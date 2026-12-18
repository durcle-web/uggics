// Anticlone: recebe o aviso de clone e manda alerta ao dono.
// Caminho: /.netlify/functions/anticlone (Netlify Functions, formato novo).
//
// Recebe dois tipos de aviso:
//   POST  (sendBeacon das camadas JS): JSON com host, URL limpa, referrer, título, camada
//   GET   (imagem de referência do CSS): o domínio do clone vem no cabeçalho Referer
//
// Variáveis de ambiente (Netlify > Site configuration > Environment variables):
//   ANTICLONE_HOSTS        hosts oficiais, separados por vírgula (padrão: durcle.com,www.durcle.com)
//   RESEND_API_KEY         chave da Resend para mandar e-mail (sem ela, só registra)
//   ALERTA_EMAIL_PARA      e-mail do dono
//   ALERTA_EMAIL_DE        remetente (padrão: Anticlone <onboarding@resend.dev>)
//   ALERTA_WEBHOOK_URL     opcional: webhook do OpenBot (ou outro) que recebe o alerta em JSON
//   ALERTA_WEBHOOK_SECRET  segredo de assinatura do webhook do OpenBot (HMAC-SHA256)
//   ALERTA_WEBHOOK_TOKEN   opcional (outro webhook): enviado como Authorization: Bearer
//   ANTICLONE_INTERVALO_H  horas entre e-mails do mesmo clone (padrão 6)
//   ANTICLONE_MAX_DIA      teto de e-mails por dia, contra spam (padrão 20)
//
// Privacidade: não guarda IP, cookies nem nada do visitante. Só o endereço do clone.

const GIF = Uint8Array.from(atob("R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"), (c) => c.charCodeAt(0));
const IGNORA = ["translate.goog", "googleusercontent.com", "web.archive.org", "archive.ph", "archive.today"];
const memoria = new Map(); // reserva quando o Netlify Blobs não está disponível (ex.: teste local)

const env = (n, p = "") => (globalThis.Netlify?.env?.get?.(n) ?? process.env[n] ?? p);
const corta = (s, n) => String(s ?? "").replace(/[\u0000-\u001f]/g, " ").slice(0, n);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const hostDe = (u) => { try { return new URL(u).hostname.toLowerCase().replace(/\.$/, ""); } catch { return ""; } };

// Nomes do projeto na Netlify (o antigo fica só durante a troca).
const NOMES = ["achadinhosdebeleza", "fframers"];

function oficial(h, site) {
  if (!h) return true;
  const hosts = env("ANTICLONE_HOSTS", "durcle.com,www.durcle.com").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
  if (["localhost", "127.0.0.1"].includes(h) || hosts.includes(h)) return true;
  if (hosts.some((o) => h.endsWith("." + o.replace(/^www\./, "")))) return true;
  if ([site, ...NOMES].some((n) => n && (h === `${n}.netlify.app` || h.endsWith(`--${n}.netlify.app`)))) return true;
  return IGNORA.some((s) => h.endsWith(s));
}

async function abreStore() {
  try {
    const { getStore } = await import("@netlify/blobs");
    const s = getStore("anticlone");
    await s.get("__teste__"); // falha aqui se não houver ambiente Blobs
    return s;
  } catch {
    return {
      get: async (k) => memoria.get(k) ?? null,
      setJSON: async (k, v) => void memoria.set(k, v),
    };
  }
}

async function enviaEmail(a) {
  const chave = env("RESEND_API_KEY"), para = env("ALERTA_EMAIL_PARA");
  if (!chave || !para) return "sem-config";
  const linhas = [
    ["Domínio do clone", a.host],
    ["Endereço visto", a.url || "(só o domínio: aviso veio do CSS)"],
    ["De onde veio o visitante", a.referrer || "(desconhecido)"],
    ["Título da página", a.titulo || "-"],
    ["Idioma da página", a.idioma || "-"],
    ["Camada que detectou", `${a.camada} (${a.tipo})`],
    ["Primeira vez", a.primeira],
    ["Avisos até agora", String(a.total)],
    ["Horário (Brasília)", a.quando],
  ];
  const html = `<h2>Clone da oferta detectado</h2><table cellpadding="6">${linhas
    .map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v)}</td></tr>`).join("")}</table>
<p>Os visitantes desse clone estão sendo levados para a página e o checkout oficiais.</p>
<p>Investigar: <a href="https://who.is/whois/${esc(a.host)}">dono do domínio</a> ·
<a href="https://crt.sh/?q=${esc(a.host)}">certificados</a> ·
<a href="https://urlscan.io/search/#domain:${esc(a.host)}">urlscan</a></p>
<p>Não entre em contato nem ataque o site. Guarde este e-mail como prova.</p>`;
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${chave}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env("ALERTA_EMAIL_DE", "Anticlone <onboarding@resend.dev>"),
      to: para.split(",").map((s) => s.trim()),
      subject: `[Anticlone] Clone detectado: ${a.host}`,
      html,
    }),
  });
  return r.ok ? "enviado" : `erro-${r.status}`;
}

async function enviaWebhook(a) {
  const url = env("ALERTA_WEBHOOK_URL");
  if (!url) return "sem-config";
  const body = JSON.stringify({ type: "anticlone.clone", occurredAt: new Date().toISOString(), data: a });
  const h = { "Content-Type": "application/json" };
  const segredo = env("ALERTA_WEBHOOK_SECRET");
  if (segredo) {
    // Assinatura do OpenBot: HMAC-SHA256 de "<timestamp>.<delivery id>.<corpo>".
    const { createHmac, randomUUID } = await import("node:crypto");
    const ts = String(Math.floor(Date.now() / 1000));
    const id = "ac-" + randomUUID();
    h["x-openbot-timestamp"] = ts;
    h["x-openbot-delivery-id"] = id;
    h["x-openbot-signature"] = "sha256=" + createHmac("sha256", segredo).update(`${ts}.${id}.${body}`).digest("hex");
  } else if (env("ALERTA_WEBHOOK_TOKEN")) h.Authorization = `Bearer ${env("ALERTA_WEBHOOK_TOKEN")}`;
  const r = await fetch(url, { method: "POST", headers: h, body });
  return r.ok ? "enviado" : `erro-${r.status}`;
}

async function alerta(dados) {
  const store = await abreStore();
  const agora = Date.now();
  const chave = "clone/" + dados.host;
  const reg = (await store.get(chave, { type: "json" })) || { primeira: agora, total: 0, ultimoEmail: 0, camadas: [] };
  reg.total += 1;
  reg.ultimo = agora;
  reg.ultimaUrl = dados.url || reg.ultimaUrl || "";
  if (!reg.camadas.includes(dados.camada)) reg.camadas = [...reg.camadas, dados.camada].slice(0, 20);

  const intervalo = Number(env("ANTICLONE_INTERVALO_H", "6")) * 3600e3;
  const dia = new Date(agora).toISOString().slice(0, 10);
  const cota = (await store.get("cota/" + dia, { type: "json" })) || { n: 0 };
  let resultado = { email: "limitado", webhook: "limitado" };

  if (agora - reg.ultimoEmail >= intervalo && cota.n < Number(env("ANTICLONE_MAX_DIA", "20"))) {
    reg.ultimoEmail = agora;
    cota.n += 1;
    await store.setJSON("cota/" + dia, cota);
    const a = {
      ...dados,
      total: reg.total,
      primeira: new Date(reg.primeira).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" }),
      quando: new Date(agora).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" }),
    };
    const [email, webhook] = await Promise.allSettled([enviaEmail(a), enviaWebhook(a)]);
    resultado = { email: email.value ?? "erro", webhook: webhook.value ?? "erro" };
  }
  await store.setJSON(chave, reg);
  console.log("anticlone", JSON.stringify({ host: dados.host, camada: dados.camada, total: reg.total, ...resultado }));
  return resultado;
}

const resposta = (r = null) =>
  new Response(r ? GIF : null, {
    status: r ? 200 : 204,
    headers: {
      ...(r ? { "Content-Type": "image/gif" } : {}),
      "Cache-Control": "private, max-age=86400",
      "Access-Control-Allow-Origin": "*",
    },
  });

export default async (req, context) => {
  const site = context?.site?.name || env("SITE_NAME");
  try {
    if (req.method === "GET") {
      // Imagem pedida pelo CSS: o domínio de quem pediu vem no Referer.
      const ref = req.headers.get("referer") || "";
      const host = hostDe(ref);
      const camada = corta(new URL(req.url).searchParams.get("l"), 12) || "css";
      if (!oficial(host, site)) {
        await alerta({ host, url: "", referrer: "", titulo: "", camada, tipo: "css", origem: corta(new URL(ref).origin, 200) });
      }
      return resposta(true);
    }
    if (req.method === "POST") {
      const txt = (await req.text()).slice(0, 4000);
      let p = {};
      try { p = JSON.parse(txt); } catch { return resposta(); }
      const host = corta(p.h, 253).toLowerCase() || hostDe(p.u);
      if (!host || oficial(host, site) || !/^[a-z0-9.-]+$/.test(host)) return resposta();
      await alerta({
        host,
        url: corta(p.u, 300),
        referrer: corta(p.r, 200),
        titulo: corta(p.t, 120),
        canonical: corta(p.c, 200),
        camada: corta(p.l, 12),
        idioma: corta(p.g, 5),
        tipo: "js",
      });
      return resposta();
    }
    if (req.method === "OPTIONS") return resposta();
    return new Response("Method not allowed", { status: 405 });
  } catch (e) {
    console.error("anticlone erro", e?.message);
    return resposta(req.method === "GET");
  }
};
