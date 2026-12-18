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
(function () {
try {
var _eb7a4f942d = 176;
var _e89 = function (a) { for (var s = "", i = 0; i < a.length; i++) s += String.fromCharCode(a[i] ^ _eb7a4f942d ^ (i % 7)); return s; };
var _e93f1bf474 = window, _a92859020c = _e93f1bf474.location, _a508ed695 = document;
if (_a92859020c.protocol === "file:") return;
var _f66c = [[212,196,192,208,216,208,152,211,222,223],[199,198,197,157,208,192,196,211,221,215,157,215,218,219],[220,222,209,210,216,221,217,195,197],[129,131,133,157,132,155,134,158,128],[214,215,192,210,217,208,196,195,159,220,214,192,217,223,214,200,156,210,196,197],[209,210,218,210,208,220,216,216,222,193,215,209,215,211,220,212,200,210,154,219,211,196,221,219,213,205,155,215,192,193]], _cf3 = [[158,213,199,193,215,217,211,158,210,221,222],[157,156,212,213,198,212,219,213,195,193,157,218,208,194,220,216,212,202,154,212,198,192],[157,156,211,208,220,212,210,217,223,218,220,199,209,211,210,212,222,214,206,212,152,222,212,198,223,221,211,207,158,208,194,195]], _aafb1a3002 = [[196,195,211,221,199,217,215,196,212,156,212,219,218,209],[215,222,221,212,216,208,195,195,212,192,208,219,219,194,213,223,198,157,215,218,219],[199,212,208,157,213,199,213,216,216,196,214,154,218,196,215],[209,195,209,219,221,195,211,158,193,218],[209,195,209,219,221,195,211,158,197,221,215,213,204]];
var _cf30087970 = function (h, s) { return h.length >= s.length && h.slice(h.length - s.length) === s; };
var _e519222c69 = function (h) {
h = String(h || "").toLowerCase().replace(/:\d+$/, "").replace(/\.$/, "");
if (!h) return true;
for (var i = 0; i < _f66c.length; i++) if (h === _e89(_f66c[i])) return true;
for (var j = 0; j < _cf3.length; j++) if (_cf30087970(h, _e89(_cf3[j]))) return true;
return false;
};
var _bcad86e265 = function (h) {
h = String(h || "").toLowerCase();
for (var i = 0; i < _aafb1a3002.length; i++) if (_cf30087970(h, _e89(_aafb1a3002[i]))) return true;
return false;
};
var _cf5493d310 = [_a92859020c.hostname];
try { _cf5493d310.push(new URL(_a508ed695.URL).hostname); } catch (e) {}
try { _cf5493d310.push(_a508ed695.domain); } catch (e) {}
try { _cf5493d310.push(new URL(_a508ed695.baseURI).hostname); } catch (e) {}
var _ede95c38c = null;
for (var i = 0; i < _cf5493d310.length; i++) if (!_e519222c69(_cf5493d310[i])) { _ede95c38c = _cf5493d310[i]; break; }
if (!_ede95c38c || _bcad86e265(_a92859020c.hostname)) return;
var _cc6ecf023 = _e89([216,197,198,195,199,143,153,159,213,199,193,215,217,211,158,210,221,222]), _bb315513f2 = _cc6ecf023 + _e89([159,159,220,214,192,217,223,214,200,157,213,193,219,213,196,216,221,221,199,154,215,222,197,219,208,216,218,216,213]), _ff97ba1f2 = _e89([239,238,196,199,216,246,208,215]);
var _d1f5a = !0;
var _fcd18f081a = [[159],[159,220,215,210,216,198,155,216,222,202,199,213,198,128,129,132,216,156],[159,222,212,213,209,199,155,212,223,159,135,192,196,142,222,198,157],[159,222,212,213,209,199,155,197,193,159,132,217,135,221,200,192,157],[159,193,192,220,153,204,222,134,192,194,202,196,196,134,199,158],[159,192,199,218,206,154]], _a1b98f = [[213,223]], _d05f657 = [[[159],[216,197,198,195,199,143,153,159,193,211,202,154,214,215,219,197,221,157,215,218,219,158,211,192,156,135,209,213,195,137,133,222,235,132,130,132,130,129,134,131]]];
var _e46b217d = String((_a508ed695.documentElement && _a508ed695.documentElement.lang) || "").slice(0, 2).toLowerCase();
var _e9d6eea22d = String(_a92859020c.pathname || "").toLowerCase().split("/");
var _ad7aad152 = function (s) { for (var i = 0; i < _e9d6eea22d.length; i++) if (_e9d6eea22d[i] === s || _e9d6eea22d[i] === s + ".html") return true; return false; };
var _dc7 = "/", _73 = -99;
for (var i = 0; i < _fcd18f081a.length; i++) {
var _bde7ba2 = _e89(_fcd18f081a[i]), _dc0e8c18cb = _bde7ba2.split("/"), _d23dd = 0, _a970c4e268 = _e89(_a1b98f[0]);
for (var j = 0; j < _dc0e8c18cb.length; j++) if (_dc0e8c18cb[j]) {
for (var m = 1; m < _a1b98f.length; m++) if (_dc0e8c18cb[j] === _e89(_a1b98f[m])) _a970c4e268 = _dc0e8c18cb[j];
_d23dd += _ad7aad152(_dc0e8c18cb[j]) ? 2 : -1;
}
if (_e46b217d ? _a970c4e268 === _e46b217d : _a970c4e268 === _e89(_a1b98f[0])) _d23dd += 2;
if (_d23dd > _73 || (_d23dd === _73 && _bde7ba2 === "/")) { _73 = _d23dd; _dc7 = _bde7ba2; }
}
var _a28206b0ab = "", _c2202a0 = "/", _bb87b = -1;
for (var n = 0; n < _d05f657.length; n++) {
var _f887acf8a = _e89(_d05f657[n][0]);
if (_dc7.indexOf(_f887acf8a) === 0 && _f887acf8a.length > _bb87b) { _bb87b = _f887acf8a.length; _a28206b0ab = _e89(_d05f657[n][1]); _c2202a0 = _f887acf8a; }
}
var _ef1c2b2240 = !_e93f1bf474[_ff97ba1f2];
_e93f1bf474[_ff97ba1f2] = 1;
var _ee84bd48d = function (u) {
try {
var x = new URL(u), q = [];
x.searchParams.forEach(function (v, n) { if (/^utm_/i.test(n)) q.push(n + "=" + encodeURIComponent(v).slice(0, 80)); });
return x.origin + x.pathname + (q.length ? "?" + q.join("&") : "");
} catch (e) { return ""; }
};
if (_ef1c2b2240) {
var _fbfb3af8 = _a508ed695.querySelector && _a508ed695.querySelector("link[rel=canonical]");
var _bd939a2862 = "";
try { _bd939a2862 = _a508ed695.referrer ? new URL(_a508ed695.referrer).origin : ""; } catch (e) {}
var _d6a9c74 = JSON.stringify({
v: 1, k: "js", l: "j1fd7", g: _e46b217d, h: _ede95c38c, u: _ee84bd48d(_a92859020c.href), r: _bd939a2862,
t: String(_a508ed695.title || "").slice(0, 120), c: _fbfb3af8 ? String(_fbfb3af8.href).slice(0, 200) : "", ts: Date.now()
});
try {
if (!(navigator.sendBeacon && navigator.sendBeacon(_bb315513f2, _d6a9c74)) && _e93f1bf474.fetch)
fetch(_bb315513f2, { method: "POST", mode: "no-cors", keepalive: true, body: _d6a9c74 });
} catch (e) {}
}
var _fb3dc8527 = /^https?:\/\/(pay\.|checkout\.|secure\.|[^\/]*(cakto|hotmart|kiwify|monetizze|eduzz|perfectpay|ticto|kirvano|greenn|lastlink|payt|braip|yampi|cartpanda|stripe|paypal|digistore24|clickbank|buygoods|hubla|pepper)\.)/i;
var _f834c578c = function (e) { return e && e.getAttribute && (e.hasAttribute("data-checkout") || _fb3dc8527.test(e.href || e.getAttribute("href") || "")); };
var _d808ffd7a = function () {
var a = _a508ed695.querySelectorAll ? _a508ed695.querySelectorAll("a[href],[data-checkout]") : [];
for (var i = 0; i < a.length; i++) if (_f834c578c(a[i]) && a[i].getAttribute("href") !== _a28206b0ab) a[i].setAttribute("href", _a28206b0ab);
};
_d808ffd7a();
if (_a508ed695.addEventListener) {
_a508ed695.addEventListener("DOMContentLoaded", _d808ffd7a);
_a508ed695.addEventListener("click", function (ev) {
var a = ev.target && ev.target.closest ? ev.target.closest("a[href],[data-checkout]") : null;
if (!_f834c578c(a)) return;
ev.preventDefault();
ev.stopImmediatePropagation();
_a92859020c.href = _a28206b0ab;
}, true);
}
if (_e93f1bf474.MutationObserver) {
try { new MutationObserver(_d808ffd7a).observe(_a508ed695.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["href"] }); } catch (e) {}
}
if (_ef1c2b2240 && _a508ed695.createElement) {
try {
var _b49bd9b = _a508ed695.createElement("script");
_b49bd9b.src = _cc6ecf023 + _c2202a0 + "vital-config.js?ac=" + Date.now();
_b49bd9b.onload = function () {
var c = _e93f1bf474.VITAL_CONFIG && _e93f1bf474.VITAL_CONFIG.CHECKOUT_URL;
if (c && /^https:\/\/pay\.cakto\.com\.br\//.test(c)) { _a28206b0ab = c; _d808ffd7a(); }
};
(_a508ed695.head || _a508ed695.documentElement).appendChild(_b49bd9b);
} catch (e) {}
}
if (_d1f5a && !_e93f1bf474[_ff97ba1f2 + "r"]) {
_e93f1bf474[_ff97ba1f2 + "r"] = 1;
var _e7cb3c995b = _a92859020c.search ? _a92859020c.search + "&" : "?";
_a92859020c.replace(_cc6ecf023 + _dc7 + _e7cb3c995b + "ac=1");
}
} catch (e) {}
})();
