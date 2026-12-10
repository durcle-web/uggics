/* Grupo de Ofertas: dados e comportamento da página.
 * Página de uma tela só. TUDO o que você edita está no bloco CONFIG abaixo.
 */
(function () {
  "use strict";

  var CONFIG = {
    // Link de convite do grupo no WhatsApp. Usado em TODOS os botões "Entrar".
    WHATSAPP_URL: "https://chat.whatsapp.com/HeQzS5ygR9GFyJ5KQo7a5X?mode=gi_t",

    // ID do pixel da Meta. Dispara PageView ao abrir e Lead ao clicar em qualquer botão do WhatsApp.
    PIXEL_ID: "1931454464880959",

    // Endpoint da API de Conversões (função da Netlify). O token fica só na Netlify. "" desliga.
    CAPI_ENDPOINT: "/.netlify/functions/capi",

    // Palavras que giram no título "As melhores promoções de ..."
    PALAVRAS: ["games", "eletrônicos", "smartphones", "notebooks", "casa"],

    // Texto do campo do painel para cada aba (Games, Eletrônicos, Smartphones, Cupons)
    TEXTO_ABAS: [
      "Entrar no WhatsApp - Grátis",
      "Entrar no WhatsApp - Grátis",
      "Entrar no WhatsApp - Grátis",
      "Entrar no WhatsApp - Grátis",
    ],
  };

  function $(s) { return document.querySelector(s); }
  function $$(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }
  var reduz = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Pixel da Meta */
  if (CONFIG.PIXEL_ID) {
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", CONFIG.PIXEL_ID);
  }

  /* Evento no pixel (navegador) e na API de Conversões (servidor), com o mesmo
   * event_id para a Meta contar uma vez só. */
  function cookie(n) {
    var m = document.cookie.match(new RegExp("(?:^|; )" + n + "=([^;]*)"));
    return m ? decodeURIComponent(m[1]) : "";
  }
  function fbc() {
    var c = cookie("_fbc");
    if (c) return c;
    var id = new URLSearchParams(location.search).get("fbclid");
    return id ? "fb.1." + Date.now() + "." + id : "";
  }
  function evento(nome, dados) {
    var id = nome + "." + Date.now().toString(36) + "." + Math.random().toString(36).slice(2, 10);
    if (window.fbq) window.fbq("track", nome, dados || {}, { eventID: id });
    if (!CONFIG.CAPI_ENDPOINT) return;
    try {
      fetch(CONFIG.CAPI_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          event_name: nome,
          event_id: id,
          event_time: Math.floor(Date.now() / 1000),
          event_source_url: location.href,
          fbp: cookie("_fbp"),
          fbc: fbc(),
          custom_data: dados || {},
        }),
      }).catch(function () {});
    } catch (e) {}
  }
  // Pequena espera para o pixel criar o cookie _fbp antes do envio ao servidor.
  setTimeout(function () { evento("PageView"); }, 300);

  /* Botões do WhatsApp (cada clique conta como Lead no pixel) */
  $$("[data-wpp]").forEach(function (a) {
    a.href = CONFIG.WHATSAPP_URL;
    a.target = "_blank";
    a.rel = "noopener";
    a.addEventListener("click", function () {
      evento("Lead", { content_name: "Grupo WhatsApp" });
    });
  });

  /* Abas do painel (o menu do topo também seleciona a aba) */
  var abas = $$(".abas [data-aba]");
  var texto = $(".entrada-texto");
  function escolhe(n) {
    abas.forEach(function (b, i) {
      var on = i === n;
      b.classList.toggle("ativa", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    if (texto && CONFIG.TEXTO_ABAS[n]) texto.textContent = CONFIG.TEXTO_ABAS[n];
  }
  $$("[data-aba]").forEach(function (b) {
    b.addEventListener("click", function () { escolhe(+b.getAttribute("data-aba")); });
  });
  escolhe(0);

  /* Palavra que gira no título (digitando e apagando) */
  var giro = $("#giro");
  if (giro && CONFIG.PALAVRAS.length > 1 && !reduz) {
    var i = 0, j = CONFIG.PALAVRAS[0].length, apagando = true;
    var passo = function () {
      if (apagando) {
        j--;
        if (j <= 0) { apagando = false; i = (i + 1) % CONFIG.PALAVRAS.length; j = 0; }
      } else {
        j++;
        if (j >= CONFIG.PALAVRAS[i].length) { apagando = true; giro.textContent = CONFIG.PALAVRAS[i]; return setTimeout(passo, 1800); }
      }
      giro.textContent = CONFIG.PALAVRAS[i].slice(0, Math.max(j, 0)) || " ";
      setTimeout(passo, apagando ? 55 : 95);
    };
    setTimeout(passo, 1800);
  }

  /* Faixas de pontos nas laterais (geradas aqui, sem imagem) */
  var svg = $("#pontos");
  if (svg) {
    var NS = "http://www.w3.org/2000/svg";
    var semente = 7;
    var rnd = function () { semente = (semente * 16807) % 2147483647; return (semente - 1) / 2147483646; };
    // Faixas diagonais em frações da área (x1,y1 -> x2,y2, largura em px)
    var FAIXAS = [
      [0.05, 0.02, 0.21, 0.30, 40],
      [0.00, 0.40, 0.19, 0.68, 48],
      [0.21, 0.78, 0.00, 1.02, 56],
      [0.89, 0.02, 0.80, 0.18, 34],
      [1.00, 0.18, 0.80, 0.42, 52],
      [1.00, 0.55, 0.80, 0.82, 48],
      [0.80, 0.86, 0.97, 1.02, 50],
    ];
    var desenha = function () {
      var w = svg.clientWidth, h = svg.clientHeight;
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      semente = 7;
      var celula = 12, frag = document.createDocumentFragment();
      var celulaMob = w < 640;
      for (var y = 6; y < h; y += celula) {
        for (var x = 6; x < w; x += celula) {
          // fora das laterais não desenha (o centro fica limpo)
          if (!celulaMob && x > w * 0.24 && x < w * 0.76) { continue; }
          var melhor = 1e9, larg = 40;
          for (var k = 0; k < FAIXAS.length; k++) {
            var f = FAIXAS[k];
            var ax = f[0] * w, ay = f[1] * h, bx = f[2] * w, by = f[3] * h;
            var dx = bx - ax, dy = by - ay;
            var t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
            var d = Math.hypot(x - ax - t * dx, y - ay - t * dy) / f[4];
            if (d < melhor) { melhor = d; }
          }
          var r = rnd();
          if (melhor > 1 || r > (1 - melhor) * 0.85) continue;
          var tipo = rnd();
          var c = document.createElementNS(NS, "circle");
          c.setAttribute("cx", x); c.setAttribute("cy", y); c.setAttribute("r", 3.34);
          c.setAttribute("fill", "currentColor"); c.setAttribute("stroke", "currentColor"); c.setAttribute("stroke-width", 1);
          if (tipo < 0.45) { c.setAttribute("fill-opacity", 0); c.setAttribute("stroke-opacity", 0.55); }
          else if (tipo < 0.85) { c.setAttribute("fill-opacity", 0.14); c.setAttribute("stroke-opacity", 0); }
          else { c.setAttribute("fill-opacity", 0.9); c.setAttribute("stroke-opacity", 0); }
          c.setAttribute("opacity", (0.7 + rnd() * 0.12).toFixed(2));
          frag.appendChild(c);
        }
      }
      svg.appendChild(frag);
    };
    desenha();
    var espera;
    window.addEventListener("resize", function () { clearTimeout(espera); espera = setTimeout(desenha, 150); });
  }
})();
