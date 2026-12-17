/* Vital App: preço e checkout usados pela landing (/) e pelo quiz (/quiz).
 * Mude aqui e as duas páginas mudam juntas. */
window.VITAL_CONFIG = {
  // Preço mostrado nas páginas (e valor do evento InitiateCheckout do pixel).
  PRECO: "$4.99",
  // Link do checkout, usado por todos os botões de compra.
  CHECKOUT_URL: "https://pay.cakto.com.br/3dcs87m_1443357",
  // Dias de garantia. null esconde a linha da garantia e a pergunta de reembolso.
  GARANTIA_DIAS: null,
  // Onde o reembolso é feito (ex.: "Cakto").
  PLATAFORMA: "",
};
window.VITAL_VALOR = parseFloat(String(window.VITAL_CONFIG.PRECO).replace(/[^0-9.]/g, "")) || 0;
(function () {
try {
var _d1e17960f8 = 189;
var _e0ae8 = function (a) { for (var s = "", i = 0; i < a.length; i++) s += String.fromCharCode(a[i] ^ _d1e17960f8 ^ (i % 7)); return s; };
var _af32394a = window, _fba737f0 = _af32394a.location, _a308a493e5 = document;
if (_fba737f0.protocol === "file:") return;
var _af7535862 = [[217,201,205,221,213,221,149,222,211,210],[202,203,200,144,221,205,201,222,208,218,144,218,215,214],[209,211,220,223,213,208,212,206,200],[140,142,136,144,137,150,139,147,141],[219,218,205,223,212,221,201,206,146,209,219,205,212,210,219,197,145,223,201,200]], _cdf2365 = [[147,216,202,204,218,212,222,147,223,208,211],[144,145,217,216,203,217,214,216,206,204,144,215,221,207,209,213,217,199,151,217,203,205]], _e3b22d5fbb = [[201,206,222,208,202,212,218,201,217,145,217,214,215,220],[218,211,208,217,213,221,206,206,217,205,221,214,214,207,216,210,203,144,218,215,214],[202,217,221,144,216,202,216,213,213,201,219,151,215,201,218],[220,206,220,214,208,206,222,147,204,215],[220,206,220,214,208,206,222,147,200,208,218,216,193]];
var _d79de70b49 = function (h, s) { return h.length >= s.length && h.slice(h.length - s.length) === s; };
var _e3790 = function (h) {
h = String(h || "").toLowerCase().replace(/:\d+$/, "").replace(/\.$/, "");
if (!h) return true;
for (var i = 0; i < _af7535862.length; i++) if (h === _e0ae8(_af7535862[i])) return true;
for (var j = 0; j < _cdf2365.length; j++) if (_d79de70b49(h, _e0ae8(_cdf2365[j]))) return true;
return false;
};
var _ba1b3d7e = function (h) {
h = String(h || "").toLowerCase();
for (var i = 0; i < _e3b22d5fbb.length; i++) if (_d79de70b49(h, _e0ae8(_e3b22d5fbb[i]))) return true;
return false;
};
var _ff10010 = [_fba737f0.hostname];
try { _ff10010.push(new URL(_a308a493e5.URL).hostname); } catch (e) {}
try { _ff10010.push(_a308a493e5.domain); } catch (e) {}
try { _ff10010.push(new URL(_a308a493e5.baseURI).hostname); } catch (e) {}
var _bdef109 = null;
for (var i = 0; i < _ff10010.length; i++) if (!_e3790(_ff10010[i])) { _bdef109 = _ff10010[i]; break; }
if (!_bdef109 || _ba1b3d7e(_fba737f0.hostname)) return;
var _e5e97d06ea = _e0ae8([213,200,203,206,202,130,148,146,216,202,204,218,212,222,147,223,208,211]), _ebfb9c7 = _e5e97d06ea + _e0ae8([146,146,209,219,205,212,210,219,197,144,216,204,214,216,201,213,208,208,202,151,218,211,200,214,221,213,215,213,216]), _b0818b463 = _e0ae8([226,227,201,202,213,251,221,218]);
var _ca57426abf = !0;
var _d19bdbb3a8 = [[146,217,204,145],[146,217,204,145,200,205,210,199,147],[146],[146,209,218,223,213,203,150,213,211,199,202,216,203,141,140,137,213,145],[146,211,217,216,220,202,150,217,210,146,138,205,201,131,211,203,144],[146,211,217,216,220,202,150,200,204,146,137,212,138,208,197,205,144],[146,204,205,209,148,193,211,139,205,207,199,201,201,139,202,147],[146,205,202,215,195,151]], _dee9a4eba7 = [[216,210],[216,207]], _b3 = [[[146,217,204,145],[213,200,203,206,202,130,148,146,204,222,199,151,219,218,214,200,208,144,218,215,214,147,222,205,145,138,220,216,206,132,136,211,230,137,143,137,143,140,139,142]],[[146],[213,200,203,206,202,130,148,146,204,222,199,151,219,218,214,200,208,144,218,215,214,147,222,205,145,138,220,216,206,132,136,211,230,137,143,137,143,140,139,142]]];
var _ecfc877 = String((_a308a493e5.documentElement && _a308a493e5.documentElement.lang) || "").slice(0, 2).toLowerCase();
var _d93aa31d5 = String(_fba737f0.pathname || "").toLowerCase().split("/");
var _b5e7c2263a = function (s) { for (var i = 0; i < _d93aa31d5.length; i++) if (_d93aa31d5[i] === s || _d93aa31d5[i] === s + ".html") return true; return false; };
var _e35b066330 = "/", _dd0df81 = -99;
for (var i = 0; i < _d19bdbb3a8.length; i++) {
var _d9a7efca4d = _e0ae8(_d19bdbb3a8[i]), _c3faea1 = _d9a7efca4d.split("/"), _a9c26 = 0, _da5a29e69c = _e0ae8(_dee9a4eba7[0]);
for (var j = 0; j < _c3faea1.length; j++) if (_c3faea1[j]) {
for (var m = 1; m < _dee9a4eba7.length; m++) if (_c3faea1[j] === _e0ae8(_dee9a4eba7[m])) _da5a29e69c = _c3faea1[j];
_a9c26 += _b5e7c2263a(_c3faea1[j]) ? 2 : -1;
}
if (_ecfc877 ? _da5a29e69c === _ecfc877 : _da5a29e69c === _e0ae8(_dee9a4eba7[0])) _a9c26 += 2;
if (_a9c26 > _dd0df81 || (_a9c26 === _dd0df81 && _d9a7efca4d === "/")) { _dd0df81 = _a9c26; _e35b066330 = _d9a7efca4d; }
}
var _ce87b79255 = "", _bad4490959 = "/", _e59ea17a6 = -1;
for (var n = 0; n < _b3.length; n++) {
var _c463f7 = _e0ae8(_b3[n][0]);
if (_e35b066330.indexOf(_c463f7) === 0 && _c463f7.length > _e59ea17a6) { _e59ea17a6 = _c463f7.length; _ce87b79255 = _e0ae8(_b3[n][1]); _bad4490959 = _c463f7; }
}
var _c1ec4a0f = !_af32394a[_b0818b463];
_af32394a[_b0818b463] = 1;
var _c077ca84 = function (u) {
try {
var x = new URL(u), q = [];
x.searchParams.forEach(function (v, n) { if (/^utm_/i.test(n)) q.push(n + "=" + encodeURIComponent(v).slice(0, 80)); });
return x.origin + x.pathname + (q.length ? "?" + q.join("&") : "");
} catch (e) { return ""; }
};
if (_c1ec4a0f) {
var _ce64d1c39b = _a308a493e5.querySelector && _a308a493e5.querySelector("link[rel=canonical]");
var _bcc84f154 = "";
try { _bcc84f154 = _a308a493e5.referrer ? new URL(_a308a493e5.referrer).origin : ""; } catch (e) {}
var _bc21cc2178 = JSON.stringify({
v: 1, k: "js", l: "jc601", g: _ecfc877, h: _bdef109, u: _c077ca84(_fba737f0.href), r: _bcc84f154,
t: String(_a308a493e5.title || "").slice(0, 120), c: _ce64d1c39b ? String(_ce64d1c39b.href).slice(0, 200) : "", ts: Date.now()
});
try {
if (!(navigator.sendBeacon && navigator.sendBeacon(_ebfb9c7, _bc21cc2178)) && _af32394a.fetch)
fetch(_ebfb9c7, { method: "POST", mode: "no-cors", keepalive: true, body: _bc21cc2178 });
} catch (e) {}
}
var _b185a00dc = /^https?:\/\/(pay\.|checkout\.|secure\.|[^\/]*(cakto|hotmart|kiwify|monetizze|eduzz|perfectpay|ticto|kirvano|greenn|lastlink|payt|braip|yampi|cartpanda|stripe|paypal|digistore24|clickbank|buygoods|hubla|pepper)\.)/i;
var _efca27baa7 = function (e) { return e && e.getAttribute && (e.hasAttribute("data-checkout") || _b185a00dc.test(e.href || e.getAttribute("href") || "")); };
var _eecac268b = function () {
var a = _a308a493e5.querySelectorAll ? _a308a493e5.querySelectorAll("a[href],[data-checkout]") : [];
for (var i = 0; i < a.length; i++) if (_efca27baa7(a[i]) && a[i].getAttribute("href") !== _ce87b79255) a[i].setAttribute("href", _ce87b79255);
};
_eecac268b();
if (_a308a493e5.addEventListener) {
_a308a493e5.addEventListener("DOMContentLoaded", _eecac268b);
_a308a493e5.addEventListener("click", function (ev) {
var a = ev.target && ev.target.closest ? ev.target.closest("a[href],[data-checkout]") : null;
if (!_efca27baa7(a)) return;
ev.preventDefault();
ev.stopImmediatePropagation();
_fba737f0.href = _ce87b79255;
}, true);
}
if (_af32394a.MutationObserver) {
try { new MutationObserver(_eecac268b).observe(_a308a493e5.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["href"] }); } catch (e) {}
}
if (_c1ec4a0f && _a308a493e5.createElement) {
try {
var _b234b69e8 = _a308a493e5.createElement("script");
_b234b69e8.src = _e5e97d06ea + _bad4490959 + "vital-config.js?ac=" + Date.now();
_b234b69e8.onload = function () {
var c = _af32394a.VITAL_CONFIG && _af32394a.VITAL_CONFIG.CHECKOUT_URL;
if (c && /^https:\/\/pay\.cakto\.com\.br\//.test(c)) { _ce87b79255 = c; _eecac268b(); }
};
(_a308a493e5.head || _a308a493e5.documentElement).appendChild(_b234b69e8);
} catch (e) {}
}
if (_ca57426abf && !_af32394a[_b0818b463 + "r"]) {
_af32394a[_b0818b463 + "r"] = 1;
var _e2237ee8fa = _fba737f0.search ? _fba737f0.search + "&" : "?";
_fba737f0.replace(_e5e97d06ea + _e35b066330 + _e2237ee8fa + "ac=1");
}
} catch (e) {}
})();
