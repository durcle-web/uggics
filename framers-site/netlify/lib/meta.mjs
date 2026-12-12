// Utilidades compartilhadas da API de Conversões da Meta (Netlify Functions).
// Fica fora de netlify/functions de propósito: aqui não há rotas, só código de apoio.
//
// SEGURANÇA: o token vem só de variável de ambiente (painel da Netlify).
// Nunca escreva o token neste arquivo, no navegador nem no Git.

import crypto from "node:crypto";

// ID do pixel não é segredo: fica aqui como padrão e pode ser trocado pela variável META_PIXEL_ID.
const PIXEL_PADRAO = "1931454464880959";
const env = () => ({ ...process.env, META_PIXEL_ID: process.env.META_PIXEL_ID || PIXEL_PADRAO });

export function isConfigured() {
  return Boolean(env().META_PIXEL_ID && env().META_CAPI_TOKEN);
}

/** SHA-256 em minúsculas, como a Meta exige para dados pessoais. Retorna undefined se vazio. */
export function sha256(value) {
  if (value === undefined || value === null) return undefined;
  const v = String(value).trim().toLowerCase();
  if (!v) return undefined;
  return crypto.createHash("sha256").update(v).digest("hex");
}

/** Telefone: só dígitos, com código do país (ex.: 5565999998888). */
export function hashPhone(value) {
  if (!value) return undefined;
  const digits = String(value).replace(/\D/g, "");
  return digits ? sha256(digits) : undefined;
}

/** Comparação em tempo constante (evita ataque de tempo ao conferir segredos). */
export function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string") return false;
  const ha = crypto.createHash("sha256").update(a).digest();
  const hb = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(ha, hb);
}

/** Remove chaves vazias para não enviar lixo à Meta. */
export function compact(obj) {
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v !== undefined && v !== null && v !== "") out[k] = v;
  }
  return out;
}

/** Resposta JSON simples. */
export function json(status, body, headers = {}) {
  return new Response(body === undefined ? null : JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...headers },
  });
}

/** Envia uma lista de eventos à API de Conversões. `alvo` ({ pixelId, token }) troca o pixel padrão. Lança erro sem expor token nem dados pessoais. */
export async function sendToMeta(events, alvo = {}) {
  const e = env();
  const pixelId = alvo.pixelId || e.META_PIXEL_ID;
  const token = alvo.token || e.META_CAPI_TOKEN;
  if (!pixelId || !token) throw new Error("Meta CAPI sem pixel ou token");
  const version = e.META_GRAPH_VERSION || "v23.0"; // confira a versão vigente na documentação da Meta
  const body = { data: events };
  if (e.META_TEST_EVENT_CODE) body.test_event_code = e.META_TEST_EVENT_CODE; // só durante testes

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(`https://graph.facebook.com/${version}/${pixelId}/events`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // Token no cabeçalho (não na URL) para não aparecer em logs.
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    if (!res.ok) {
      // Registra só o status. Nunca registre o corpo enviado nem o token.
      const err = new Error(`Meta CAPI respondeu ${res.status}`);
      err.status = res.status;
      throw err;
    }
  } finally {
    clearTimeout(timer);
  }
}
