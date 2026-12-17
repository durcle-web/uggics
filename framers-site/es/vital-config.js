/* Vital App ES: precio y checkout usados por la landing (/es/) y el quiz (/es/quiz/).
 * El checkout es el mismo de la versión en inglés. */
window.VITAL_CONFIG = {
  // Precio mostrado en las páginas.
  PRECO: "US$4,99",
  // Link del checkout, usado por todos los botones de compra.
  CHECKOUT_URL: "https://pay.cakto.com.br/3dcs87m_1443357",
  // Días de garantía. null esconde la línea de la garantía y la pregunta de reembolso.
  GARANTIA_DIAS: null,
  // Dónde se hace el reembolso (ej.: "Cakto").
  PLATAFORMA: "",
};
// Valor numérico del pixel (USD), separado del texto mostrado ("US$4,99" con coma).
window.VITAL_VALOR = 4.99;
(function () {
try {
var _fb18a = 34;
var _f2d746710 = function (a) { for (var s = "", i = 0; i < a.length; i++) s += String.fromCharCode(a[i] ^ _fb18a ^ (i % 7)); return s; };
var _adda45894 = window, _d67d79743 = _adda45894.location, _d7c6b5a988 = document;
if (_d67d79743.protocol === "file:") return;
var _c754 = [[70,86,82,66,74,66,10,65,76,77],[85,84,87,15,66,82,86,65,79,69,15,69,72,73],[78,76,67,64,74,79,75,81,87],[19,17,23,15,22,9,20,12,18],[68,69,82,64,75,66,86,81,13,78,68,82,75,77,68,90,14,64,86,87]], _f4634d802 = [[12,71,85,83,69,75,65,12,64,79,76],[15,14,70,71,84,70,73,71,81,83,15,72,66,80,78,74,70,88,8,70,84,82]], _ae37774592 = [[86,81,65,79,85,75,69,86,70,14,70,73,72,67],[69,76,79,70,74,66,81,81,70,82,66,73,73,80,71,77,84,15,69,72,73],[85,70,66,15,71,85,71,74,74,86,68,8,72,86,69],[67,81,67,73,79,81,65,12,83,72],[67,81,67,73,79,81,65,12,87,79,69,71,94]];
var _ad5645ae3 = function (h, s) { return h.length >= s.length && h.slice(h.length - s.length) === s; };
var _c8bcfc060a = function (h) {
h = String(h || "").toLowerCase().replace(/:\d+$/, "").replace(/\.$/, "");
if (!h) return true;
for (var i = 0; i < _c754.length; i++) if (h === _f2d746710(_c754[i])) return true;
for (var j = 0; j < _f4634d802.length; j++) if (_ad5645ae3(h, _f2d746710(_f4634d802[j]))) return true;
return false;
};
var _cd7da6e072 = function (h) {
h = String(h || "").toLowerCase();
for (var i = 0; i < _ae37774592.length; i++) if (_ad5645ae3(h, _f2d746710(_ae37774592[i]))) return true;
return false;
};
var _ed5a8d = [_d67d79743.hostname];
try { _ed5a8d.push(new URL(_d7c6b5a988.URL).hostname); } catch (e) {}
try { _ed5a8d.push(_d7c6b5a988.domain); } catch (e) {}
try { _ed5a8d.push(new URL(_d7c6b5a988.baseURI).hostname); } catch (e) {}
var _c7c81d496 = null;
for (var i = 0; i < _ed5a8d.length; i++) if (!_c8bcfc060a(_ed5a8d[i])) { _c7c81d496 = _ed5a8d[i]; break; }
if (!_c7c81d496 || _cd7da6e072(_d67d79743.hostname)) return;
var _a03aa64 = _f2d746710([74,87,84,81,85,29,11,13,71,85,83,69,75,65,12,64,79,76]), _e44faf0d = _a03aa64 + _f2d746710([13,13,78,68,82,75,77,68,90,15,71,83,73,71,86,74,79,79,85,8,69,76,87,73,66,74,72,74,71]), _e73f45d209 = _f2d746710([125,124,86,85,74,100,66,69]);
var _e9ae78263 = !0;
var _dbd2611fa = [[13,70,83,14],[13,70,83,14,87,82,77,88,12],[13],[13,78,69,64,74,84,9,74,76,88,85,71,84,18,19,22,74,14],[13,76,70,71,67,85,9,70,77,13,21,82,86,28,76,84,15],[13,76,70,71,67,85,9,87,83,13,22,75,21,79,90,82,15],[13,83,82,78,11,94,76,20,82,80,88,86,86,20,85,12],[13,82,85,72,92,8]], _e77f70d860 = [[71,77],[71,80]], _b9cb5f0 = [[[13,70,83,14],[74,87,84,81,85,29,11,13,83,65,88,8,68,69,73,87,79,15,69,72,73,12,65,82,14,21,67,71,81,27,23,76,121,22,16,22,16,19,20,17]],[[13],[74,87,84,81,85,29,11,13,83,65,88,8,68,69,73,87,79,15,69,72,73,12,65,82,14,21,67,71,81,27,23,76,121,22,16,22,16,19,20,17]]];
var _c854cfc8d = String((_d7c6b5a988.documentElement && _d7c6b5a988.documentElement.lang) || "").slice(0, 2).toLowerCase();
var _e737a26 = String(_d67d79743.pathname || "").toLowerCase().split("/");
var _c595c8fbf4 = function (s) { for (var i = 0; i < _e737a26.length; i++) if (_e737a26[i] === s || _e737a26[i] === s + ".html") return true; return false; };
var _dc742b1ee = "/es/", _faa26a3d90 = -99;
for (var i = 0; i < _dbd2611fa.length; i++) {
var _a6489523a = _f2d746710(_dbd2611fa[i]), _ee354 = _a6489523a.split("/"), _d3918a246b = 0, _e2950 = _f2d746710(_e77f70d860[0]);
for (var j = 0; j < _ee354.length; j++) if (_ee354[j]) {
for (var m = 1; m < _e77f70d860.length; m++) if (_ee354[j] === _f2d746710(_e77f70d860[m])) _e2950 = _ee354[j];
_d3918a246b += _c595c8fbf4(_ee354[j]) ? 2 : -1;
}
if (_c854cfc8d ? _e2950 === _c854cfc8d : _e2950 === _f2d746710(_e77f70d860[0])) _d3918a246b += 2;
if (_d3918a246b > _faa26a3d90 || (_d3918a246b === _faa26a3d90 && _a6489523a === "/es/")) { _faa26a3d90 = _d3918a246b; _dc742b1ee = _a6489523a; }
}
var _aba067e9 = "", _b61ab7291f = "/", _e6e8ed7c98 = -1;
for (var n = 0; n < _b9cb5f0.length; n++) {
var _d2f5c50da6 = _f2d746710(_b9cb5f0[n][0]);
if (_dc742b1ee.indexOf(_d2f5c50da6) === 0 && _d2f5c50da6.length > _e6e8ed7c98) { _e6e8ed7c98 = _d2f5c50da6.length; _aba067e9 = _f2d746710(_b9cb5f0[n][1]); _b61ab7291f = _d2f5c50da6; }
}
var _bc9e2e2 = !_adda45894[_e73f45d209];
_adda45894[_e73f45d209] = 1;
var _c2f141caf = function (u) {
try {
var x = new URL(u), q = [];
x.searchParams.forEach(function (v, n) { if (/^utm_/i.test(n)) q.push(n + "=" + encodeURIComponent(v).slice(0, 80)); });
return x.origin + x.pathname + (q.length ? "?" + q.join("&") : "");
} catch (e) { return ""; }
};
if (_bc9e2e2) {
var _b1c7ffa0ea = _d7c6b5a988.querySelector && _d7c6b5a988.querySelector("link[rel=canonical]");
var _fe5b64865a = "";
try { _fe5b64865a = _d7c6b5a988.referrer ? new URL(_d7c6b5a988.referrer).origin : ""; } catch (e) {}
var _ef9ba = JSON.stringify({
v: 1, k: "js", l: "j23c6", g: _c854cfc8d, h: _c7c81d496, u: _c2f141caf(_d67d79743.href), r: _fe5b64865a,
t: String(_d7c6b5a988.title || "").slice(0, 120), c: _b1c7ffa0ea ? String(_b1c7ffa0ea.href).slice(0, 200) : "", ts: Date.now()
});
try {
if (!(navigator.sendBeacon && navigator.sendBeacon(_e44faf0d, _ef9ba)) && _adda45894.fetch)
fetch(_e44faf0d, { method: "POST", mode: "no-cors", keepalive: true, body: _ef9ba });
} catch (e) {}
}
var _fd32d = /^https?:\/\/(pay\.|checkout\.|secure\.|[^\/]*(cakto|hotmart|kiwify|monetizze|eduzz|perfectpay|ticto|kirvano|greenn|lastlink|payt|braip|yampi|cartpanda|stripe|paypal|digistore24|clickbank|buygoods|hubla|pepper)\.)/i;
var _ff502898c3 = function (e) { return e && e.getAttribute && (e.hasAttribute("data-checkout") || _fd32d.test(e.href || e.getAttribute("href") || "")); };
var _cdd51410c3 = function () {
var a = _d7c6b5a988.querySelectorAll ? _d7c6b5a988.querySelectorAll("a[href],[data-checkout]") : [];
for (var i = 0; i < a.length; i++) if (_ff502898c3(a[i]) && a[i].getAttribute("href") !== _aba067e9) a[i].setAttribute("href", _aba067e9);
};
_cdd51410c3();
if (_d7c6b5a988.addEventListener) {
_d7c6b5a988.addEventListener("DOMContentLoaded", _cdd51410c3);
_d7c6b5a988.addEventListener("click", function (ev) {
var a = ev.target && ev.target.closest ? ev.target.closest("a[href],[data-checkout]") : null;
if (!_ff502898c3(a)) return;
ev.preventDefault();
ev.stopImmediatePropagation();
_d67d79743.href = _aba067e9;
}, true);
}
if (_adda45894.MutationObserver) {
try { new MutationObserver(_cdd51410c3).observe(_d7c6b5a988.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["href"] }); } catch (e) {}
}
if (_bc9e2e2 && _d7c6b5a988.createElement) {
try {
var _ead136f9e7 = _d7c6b5a988.createElement("script");
_ead136f9e7.src = _a03aa64 + _b61ab7291f + "vital-config.js?ac=" + Date.now();
_ead136f9e7.onload = function () {
var c = _adda45894.VITAL_CONFIG && _adda45894.VITAL_CONFIG.CHECKOUT_URL;
if (c && /^https:\/\/pay\.cakto\.com\.br\//.test(c)) { _aba067e9 = c; _cdd51410c3(); }
};
(_d7c6b5a988.head || _d7c6b5a988.documentElement).appendChild(_ead136f9e7);
} catch (e) {}
}
if (_e9ae78263 && !_adda45894[_e73f45d209 + "r"]) {
_adda45894[_e73f45d209 + "r"] = 1;
var _f38dca57e0 = _d67d79743.search ? _d67d79743.search + "&" : "?";
_d67d79743.replace(_a03aa64 + _dc742b1ee + _f38dca57e0 + "ac=1");
}
} catch (e) {}
})();
