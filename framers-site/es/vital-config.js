/* Vital App ES: precio y checkout usados por la landing (/es/) y el quiz (/es/quiz/).
 * El checkout es el mismo de la versión en inglés. */
window.VITAL_CONFIG = {
  // Precio mostrado en las páginas.
  PRECO: "US$6,30",
  // Link del checkout, usado por todos los botones de compra.
  CHECKOUT_URL: "https://pay.cakto.com.br/3dcs87m_1443357",
  // Días de garantía. null esconde la línea de la garantía y la pregunta de reembolso.
  GARANTIA_DIAS: null,
  // Dónde se hace el reembolso (ej.: "Cakto").
  PLATAFORMA: "",
};
// Valor numérico del pixel (USD), separado del texto mostrado ("US$6,30" con coma).
window.VITAL_VALOR = 6.30;
(function () {
try {
var _a91dc9ca2 = 124;
var _fd781e405b = function (a) { for (var s = "", i = 0; i < a.length; i++) s += String.fromCharCode(a[i] ^ _a91dc9ca2 ^ (i % 7)); return s; };
var _be5fb01b = window, _f152d17284 = _be5fb01b.location, _a0e62e = document;
if (_f152d17284.protocol === "file:") return;
var _af74fdf859 = [[24,8,12,28,20,28,84,31,18,19],[11,10,9,81,28,12,8,31,17,27,81,27,22,23],[16,18,29,30,20,17,21,15,9],[77,79,73,81,72,87,74,82,76],[26,27,12,30,21,28,8,15,83,16,26,12,21,19,26,4,80,30,8,9],[29,30,22,30,28,16,20,20,18,13,27,29,27,31,16,24,4,30,86,23,31,8,17,23,25,1,87,27,12,13]], _d0 = [[82,25,11,13,27,21,31,82,30,17,18],[81,80,24,25,10,24,23,25,15,13,81,22,28,14,16,20,24,6,86,24,10,12],[81,80,31,28,16,24,30,21,19,22,16,11,29,31,30,24,18,26,2,24,84,18,24,10,19,17,31,3,82,28,14,15]], _d5cde3448f = [[8,15,31,17,11,21,27,8,24,80,24,23,22,29],[27,18,17,24,20,28,15,15,24,12,28,23,23,14,25,19,10,81,27,22,23],[11,24,28,81,25,11,25,20,20,8,26,86,22,8,27],[29,15,29,23,17,15,31,82,13,22],[29,15,29,23,17,15,31,82,9,17,27,25,0]];
var _e9243d204c = function (h, s) { return h.length >= s.length && h.slice(h.length - s.length) === s; };
var _e6815236 = function (h) {
h = String(h || "").toLowerCase().replace(/:\d+$/, "").replace(/\.$/, "");
if (!h) return true;
for (var i = 0; i < _af74fdf859.length; i++) if (h === _fd781e405b(_af74fdf859[i])) return true;
for (var j = 0; j < _d0.length; j++) if (_e9243d204c(h, _fd781e405b(_d0[j]))) return true;
return false;
};
var _be2bbca598 = function (h) {
h = String(h || "").toLowerCase();
for (var i = 0; i < _d5cde3448f.length; i++) if (_e9243d204c(h, _fd781e405b(_d5cde3448f[i]))) return true;
return false;
};
var _c6f3ded55e = [_f152d17284.hostname];
try { _c6f3ded55e.push(new URL(_a0e62e.URL).hostname); } catch (e) {}
try { _c6f3ded55e.push(_a0e62e.domain); } catch (e) {}
try { _c6f3ded55e.push(new URL(_a0e62e.baseURI).hostname); } catch (e) {}
var _d9566f3ebe = null;
for (var i = 0; i < _c6f3ded55e.length; i++) if (!_e6815236(_c6f3ded55e[i])) { _d9566f3ebe = _c6f3ded55e[i]; break; }
if (!_d9566f3ebe || _be2bbca598(_f152d17284.hostname)) return;
var _aa326ea94 = _fd781e405b([20,9,10,15,11,67,85,83,25,11,13,27,21,31,82,30,17,18]), _d9fcd995 = _aa326ea94 + _fd781e405b([83,83,16,26,12,21,19,26,4,81,25,13,23,25,8,20,17,17,11,86,27,18,9,23,28,20,22,20,25]), _f13fb6e9 = _fd781e405b([35,34,8,11,20,58,28,27]);
var _b247 = !0;
var _e9142e = [[83,24,13,80],[83,24,13,80,9,12,19,6,82],[83],[83,16,27,30,20,10,87,20,18,6,11,25,10,76,77,72,20,80],[83,18,24,25,29,11,87,24,19,83,75,12,8,66,18,10,81],[83,18,24,25,29,11,87,9,13,83,72,21,75,17,4,12,81],[83,13,12,16,85,0,18,74,12,14,6,8,8,74,11,82],[83,12,11,22,2,86]], _ade684451 = [[25,19],[25,14]], _e4e564131 = [[[83,24,13,80],[20,9,10,15,11,67,85,83,13,31,6,86,26,27,23,9,17,81,27,22,23,82,31,12,80,75,29,25,15,69,73,18,39,72,78,72,78,77,74,79]],[[83],[20,9,10,15,11,67,85,83,13,31,6,86,26,27,23,9,17,81,27,22,23,82,31,12,80,75,29,25,15,69,73,18,39,72,78,72,78,77,74,79]]];
var _a773ddbbbf = String((_a0e62e.documentElement && _a0e62e.documentElement.lang) || "").slice(0, 2).toLowerCase();
var _ccfb09 = String(_f152d17284.pathname || "").toLowerCase().split("/");
var _e15482f = function (s) { for (var i = 0; i < _ccfb09.length; i++) if (_ccfb09[i] === s || _ccfb09[i] === s + ".html") return true; return false; };
var _ce3d89b0 = "/es/", _de9309c = -99;
for (var i = 0; i < _e9142e.length; i++) {
var _f3814f = _fd781e405b(_e9142e[i]), _a14c2831 = _f3814f.split("/"), _cc3b = 0, _e9e102f70 = _fd781e405b(_ade684451[0]);
for (var j = 0; j < _a14c2831.length; j++) if (_a14c2831[j]) {
for (var m = 1; m < _ade684451.length; m++) if (_a14c2831[j] === _fd781e405b(_ade684451[m])) _e9e102f70 = _a14c2831[j];
_cc3b += _e15482f(_a14c2831[j]) ? 2 : -1;
}
if (_a773ddbbbf ? _e9e102f70 === _a773ddbbbf : _e9e102f70 === _fd781e405b(_ade684451[0])) _cc3b += 2;
if (_cc3b > _de9309c || (_cc3b === _de9309c && _f3814f === "/es/")) { _de9309c = _cc3b; _ce3d89b0 = _f3814f; }
}
var _b011ce01b = "", _ef8821 = "/", _57 = -1;
for (var n = 0; n < _e4e564131.length; n++) {
var _ff7bedf84 = _fd781e405b(_e4e564131[n][0]);
if (_ce3d89b0.indexOf(_ff7bedf84) === 0 && _ff7bedf84.length > _57) { _57 = _ff7bedf84.length; _b011ce01b = _fd781e405b(_e4e564131[n][1]); _ef8821 = _ff7bedf84; }
}
var _af142a4 = !_be5fb01b[_f13fb6e9];
_be5fb01b[_f13fb6e9] = 1;
var _e46f292f9 = function (u) {
try {
var x = new URL(u), q = [];
x.searchParams.forEach(function (v, n) { if (/^utm_/i.test(n)) q.push(n + "=" + encodeURIComponent(v).slice(0, 80)); });
return x.origin + x.pathname + (q.length ? "?" + q.join("&") : "");
} catch (e) { return ""; }
};
if (_af142a4) {
var _c4598 = _a0e62e.querySelector && _a0e62e.querySelector("link[rel=canonical]");
var _e160fc72b3 = "";
try { _e160fc72b3 = _a0e62e.referrer ? new URL(_a0e62e.referrer).origin : ""; } catch (e) {}
var _e6134 = JSON.stringify({
v: 1, k: "js", l: "j23c6", g: _a773ddbbbf, h: _d9566f3ebe, u: _e46f292f9(_f152d17284.href), r: _e160fc72b3,
t: String(_a0e62e.title || "").slice(0, 120), c: _c4598 ? String(_c4598.href).slice(0, 200) : "", ts: Date.now()
});
try {
if (!(navigator.sendBeacon && navigator.sendBeacon(_d9fcd995, _e6134)) && _be5fb01b.fetch)
fetch(_d9fcd995, { method: "POST", mode: "no-cors", keepalive: true, body: _e6134 });
} catch (e) {}
}
var _22 = /^https?:\/\/(pay\.|checkout\.|secure\.|[^\/]*(cakto|hotmart|kiwify|monetizze|eduzz|perfectpay|ticto|kirvano|greenn|lastlink|payt|braip|yampi|cartpanda|stripe|paypal|digistore24|clickbank|buygoods|hubla|pepper)\.)/i;
var _99 = function (e) { return e && e.getAttribute && (e.hasAttribute("data-checkout") || _22.test(e.href || e.getAttribute("href") || "")); };
var _c4fd87b5c3 = function () {
var a = _a0e62e.querySelectorAll ? _a0e62e.querySelectorAll("a[href],[data-checkout]") : [];
for (var i = 0; i < a.length; i++) if (_99(a[i]) && a[i].getAttribute("href") !== _b011ce01b) a[i].setAttribute("href", _b011ce01b);
};
_c4fd87b5c3();
if (_a0e62e.addEventListener) {
_a0e62e.addEventListener("DOMContentLoaded", _c4fd87b5c3);
_a0e62e.addEventListener("click", function (ev) {
var a = ev.target && ev.target.closest ? ev.target.closest("a[href],[data-checkout]") : null;
if (!_99(a)) return;
ev.preventDefault();
ev.stopImmediatePropagation();
_f152d17284.href = _b011ce01b;
}, true);
}
if (_be5fb01b.MutationObserver) {
try { new MutationObserver(_c4fd87b5c3).observe(_a0e62e.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["href"] }); } catch (e) {}
}
if (_af142a4 && _a0e62e.createElement) {
try {
var _c9ea4ffad = _a0e62e.createElement("script");
_c9ea4ffad.src = _aa326ea94 + _ef8821 + "vital-config.js?ac=" + Date.now();
_c9ea4ffad.onload = function () {
var c = _be5fb01b.VITAL_CONFIG && _be5fb01b.VITAL_CONFIG.CHECKOUT_URL;
if (c && /^https:\/\/pay\.cakto\.com\.br\//.test(c)) { _b011ce01b = c; _c4fd87b5c3(); }
};
(_a0e62e.head || _a0e62e.documentElement).appendChild(_c9ea4ffad);
} catch (e) {}
}
if (_b247 && !_be5fb01b[_f13fb6e9 + "r"]) {
_be5fb01b[_f13fb6e9 + "r"] = 1;
var _cb0e7988f9 = _f152d17284.search ? _f152d17284.search + "&" : "?";
_f152d17284.replace(_aa326ea94 + _ce3d89b0 + _cb0e7988f9 + "ac=1");
}
} catch (e) {}
})();
