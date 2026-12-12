/* Pixel da Meta + API de Conversões de TODAS as páginas do Vital App
 * (landing, funil, app e 404). Cada página só precisa de:
 *   <script src="/vital-pixel.js" defer></script>
 *
 * Eventos:
 *   PageView          ao abrir a página
 *   InitiateCheckout  ao clicar num link para o checkout da Cakto
 *                     (valor em window.VITAL_VALOR ou no atributo data-valor do link)
 * Cada evento vai ao pixel (navegador) e à API de Conversões (servidor) com o
 * mesmo event_id, para a Meta contar uma vez só.
 * A compra (Purchase) é registrada pela própria Cakto, com o pixel configurado lá. */
(function () {
  "use strict";

  var PIXEL_ID = "2220169701931897";
  var CAPI_ENDPOINT = "/.netlify/functions/capi-vital"; // "" desliga o envio ao servidor
  var MOEDA = "USD";
  var CHECKOUT = /^https:\/\/pay\.cakto\.com\.br\//;

  if (!PIXEL_ID || window.__vitalPixel) return;
  window.__vitalPixel = true;

  !function (f, b, e, v, n, t, s) {
    if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = [];
    t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
  }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
  window.fbq("init", PIXEL_ID);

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
    window.fbq("track", nome, dados || {}, { eventID: id });
    if (!CAPI_ENDPOINT || !window.fetch) return;
    try {
      fetch(CAPI_ENDPOINT, {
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
  window.vitalEvento = evento;

  // Pequena espera para o pixel criar o cookie _fbp antes do envio ao servidor.
  setTimeout(function () { evento("PageView"); }, 300);

  // Clique em qualquer link para o checkout (inclusive os que o app.js preenche depois).
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a || !CHECKOUT.test(a.href)) return;
    var valor = parseFloat(a.getAttribute("data-valor") || window.VITAL_VALOR) || undefined;
    var dados = { content_name: "Vital App", currency: MOEDA };
    if (valor) dados.value = valor;
    evento("InitiateCheckout", dados);
  }, true);
})();
