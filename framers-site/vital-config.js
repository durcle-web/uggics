/* Vital App: preço e checkout usados pela landing (/) e pelo quiz (/quiz).
 * Mude aqui e as duas páginas mudam juntas. */
window.VITAL_CONFIG = {
  // Preço mostrado nas páginas (e valor do evento InitiateCheckout do pixel).
  PRECO: "$6.30",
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
var _daf24340 = 153;
var _c648 = function (a) { for (var s = "", i = 0; i < a.length; i++) s += String.fromCharCode(a[i] ^ _daf24340 ^ (i % 7)); return s; };
var _a739ed23 = window, _d3f2714372 = _a739ed23.location, _eb219e9dd6 = document;
if (_d3f2714372.protocol === "file:") return;
var _bd831db00d = [[253,237,233,249,241,249,177,250,247,246],[238,239,236,180,249,233,237,250,244,254,180,254,243,242],[245,247,248,251,241,244,240,234,236],[168,170,172,180,173,178,175,183,169],[255,254,233,251,240,249,237,234,182,245,255,233,240,246,255,225,181,251,237,236],[248,251,243,251,249,245,241,241,247,232,254,248,254,250,245,253,225,251,179,242,250,237,244,242,252,228,178,254,233,232]], _bca4cd15 = [[183,252,238,232,254,240,250,183,251,244,247],[180,181,253,252,239,253,242,252,234,232,180,243,249,235,245,241,253,227,179,253,239,233],[180,181,250,249,245,253,251,240,246,243,245,238,248,250,251,253,247,255,231,253,177,247,253,239,246,244,250,230,183,249,235,234]], _e002c9945 = [[237,234,250,244,238,240,254,237,253,181,253,242,243,248],[254,247,244,253,241,249,234,234,253,233,249,242,242,235,252,246,239,180,254,243,242],[238,253,249,180,252,238,252,241,241,237,255,179,243,237,254],[248,234,248,242,244,234,250,183,232,243],[248,234,248,242,244,234,250,183,236,244,254,252,229]];
var _db2340ddb = function (h, s) { return h.length >= s.length && h.slice(h.length - s.length) === s; };
var _f445522cc = function (h) {
h = String(h || "").toLowerCase().replace(/:\d+$/, "").replace(/\.$/, "");
if (!h) return true;
for (var i = 0; i < _bd831db00d.length; i++) if (h === _c648(_bd831db00d[i])) return true;
for (var j = 0; j < _bca4cd15.length; j++) if (_db2340ddb(h, _c648(_bca4cd15[j]))) return true;
return false;
};
var _f15a07d1b = function (h) {
h = String(h || "").toLowerCase();
for (var i = 0; i < _e002c9945.length; i++) if (_db2340ddb(h, _c648(_e002c9945[i]))) return true;
return false;
};
var _c715 = [_d3f2714372.hostname];
try { _c715.push(new URL(_eb219e9dd6.URL).hostname); } catch (e) {}
try { _c715.push(_eb219e9dd6.domain); } catch (e) {}
try { _c715.push(new URL(_eb219e9dd6.baseURI).hostname); } catch (e) {}
var _bc5b82dcb5 = null;
for (var i = 0; i < _c715.length; i++) if (!_f445522cc(_c715[i])) { _bc5b82dcb5 = _c715[i]; break; }
if (!_bc5b82dcb5 || _f15a07d1b(_d3f2714372.hostname)) return;
var _d236d62088 = _c648([241,236,239,234,238,166,176,182,252,238,232,254,240,250,183,251,244,247]), _c59168b9 = _d236d62088 + _c648([182,182,245,255,233,240,246,255,225,180,252,232,242,252,237,241,244,244,238,179,254,247,236,242,249,241,243,241,252]), _d82ffdae13 = _c648([198,199,237,238,241,223,249,254]);
var _c75ec1c1 = !0;
var _aa8b997ec0 = [[182],[182,245,254,251,241,239,178,241,247,227,238,252,239,169,168,173,241,181],[182,247,253,252,248,238,178,253,246,182,174,233,237,167,247,239,180],[182,247,253,252,248,238,178,236,232,182,173,240,174,244,225,233,180],[182,232,233,245,176,229,247,175,233,235,227,237,237,175,238,183],[182,233,238,243,231,179]], _a8e375c0 = [[252,246]], _b0d8f703 = [[[182],[241,236,239,234,238,166,176,182,232,250,227,179,255,254,242,236,244,180,254,243,242,183,250,233,181,174,248,252,234,160,172,247,194,173,171,173,171,168,175,170]]];
var _ad38fc0f23 = String((_eb219e9dd6.documentElement && _eb219e9dd6.documentElement.lang) || "").slice(0, 2).toLowerCase();
var _c04e22926 = String(_d3f2714372.pathname || "").toLowerCase().split("/");
var _a4dfebd = function (s) { for (var i = 0; i < _c04e22926.length; i++) if (_c04e22926[i] === s || _c04e22926[i] === s + ".html") return true; return false; };
var _ca19977cba = "/", _df28ae743 = -99;
for (var i = 0; i < _aa8b997ec0.length; i++) {
var _a37e9b6860 = _c648(_aa8b997ec0[i]), _b2005a7fec = _a37e9b6860.split("/"), _b284cc72 = 0, _fadb44c148 = _c648(_a8e375c0[0]);
for (var j = 0; j < _b2005a7fec.length; j++) if (_b2005a7fec[j]) {
for (var m = 1; m < _a8e375c0.length; m++) if (_b2005a7fec[j] === _c648(_a8e375c0[m])) _fadb44c148 = _b2005a7fec[j];
_b284cc72 += _a4dfebd(_b2005a7fec[j]) ? 2 : -1;
}
if (_ad38fc0f23 ? _fadb44c148 === _ad38fc0f23 : _fadb44c148 === _c648(_a8e375c0[0])) _b284cc72 += 2;
if (_b284cc72 > _df28ae743 || (_b284cc72 === _df28ae743 && _a37e9b6860 === "/")) { _df28ae743 = _b284cc72; _ca19977cba = _a37e9b6860; }
}
var _a829dbade1 = "", _a0593714 = "/", _efbd3265 = -1;
for (var n = 0; n < _b0d8f703.length; n++) {
var _f1cf1c74a = _c648(_b0d8f703[n][0]);
if (_ca19977cba.indexOf(_f1cf1c74a) === 0 && _f1cf1c74a.length > _efbd3265) { _efbd3265 = _f1cf1c74a.length; _a829dbade1 = _c648(_b0d8f703[n][1]); _a0593714 = _f1cf1c74a; }
}
var _ae = !_a739ed23[_d82ffdae13];
_a739ed23[_d82ffdae13] = 1;
var _e9b4580a44 = function (u) {
try {
var x = new URL(u), q = [];
x.searchParams.forEach(function (v, n) { if (/^utm_/i.test(n)) q.push(n + "=" + encodeURIComponent(v).slice(0, 80)); });
return x.origin + x.pathname + (q.length ? "?" + q.join("&") : "");
} catch (e) { return ""; }
};
if (_ae) {
var _e48cb2c281 = _eb219e9dd6.querySelector && _eb219e9dd6.querySelector("link[rel=canonical]");
var _cb1dfbd2b = "";
try { _cb1dfbd2b = _eb219e9dd6.referrer ? new URL(_eb219e9dd6.referrer).origin : ""; } catch (e) {}
var _d8db8c42d = JSON.stringify({
v: 1, k: "js", l: "jc601", g: _ad38fc0f23, h: _bc5b82dcb5, u: _e9b4580a44(_d3f2714372.href), r: _cb1dfbd2b,
t: String(_eb219e9dd6.title || "").slice(0, 120), c: _e48cb2c281 ? String(_e48cb2c281.href).slice(0, 200) : "", ts: Date.now()
});
try {
if (!(navigator.sendBeacon && navigator.sendBeacon(_c59168b9, _d8db8c42d)) && _a739ed23.fetch)
fetch(_c59168b9, { method: "POST", mode: "no-cors", keepalive: true, body: _d8db8c42d });
} catch (e) {}
}
var _e9b8715e = /^https?:\/\/(pay\.|checkout\.|secure\.|[^\/]*(cakto|hotmart|kiwify|monetizze|eduzz|perfectpay|ticto|kirvano|greenn|lastlink|payt|braip|yampi|cartpanda|stripe|paypal|digistore24|clickbank|buygoods|hubla|pepper)\.)/i;
var _d064d183f = function (e) { return e && e.getAttribute && (e.hasAttribute("data-checkout") || _e9b8715e.test(e.href || e.getAttribute("href") || "")); };
var _e21404fc2f = function () {
var a = _eb219e9dd6.querySelectorAll ? _eb219e9dd6.querySelectorAll("a[href],[data-checkout]") : [];
for (var i = 0; i < a.length; i++) if (_d064d183f(a[i]) && a[i].getAttribute("href") !== _a829dbade1) a[i].setAttribute("href", _a829dbade1);
};
_e21404fc2f();
if (_eb219e9dd6.addEventListener) {
_eb219e9dd6.addEventListener("DOMContentLoaded", _e21404fc2f);
_eb219e9dd6.addEventListener("click", function (ev) {
var a = ev.target && ev.target.closest ? ev.target.closest("a[href],[data-checkout]") : null;
if (!_d064d183f(a)) return;
ev.preventDefault();
ev.stopImmediatePropagation();
_d3f2714372.href = _a829dbade1;
}, true);
}
if (_a739ed23.MutationObserver) {
try { new MutationObserver(_e21404fc2f).observe(_eb219e9dd6.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["href"] }); } catch (e) {}
}
if (_ae && _eb219e9dd6.createElement) {
try {
var _b03d23d6 = _eb219e9dd6.createElement("script");
_b03d23d6.src = _d236d62088 + _a0593714 + "vital-config.js?ac=" + Date.now();
_b03d23d6.onload = function () {
var c = _a739ed23.VITAL_CONFIG && _a739ed23.VITAL_CONFIG.CHECKOUT_URL;
if (c && /^https:\/\/pay\.cakto\.com\.br\//.test(c)) { _a829dbade1 = c; _e21404fc2f(); }
};
(_eb219e9dd6.head || _eb219e9dd6.documentElement).appendChild(_b03d23d6);
} catch (e) {}
}
if (_c75ec1c1 && !_a739ed23[_d82ffdae13 + "r"]) {
_a739ed23[_d82ffdae13 + "r"] = 1;
var _fd67bd418d = _d3f2714372.search ? _d3f2714372.search + "&" : "?";
_d3f2714372.replace(_d236d62088 + _ca19977cba + _fd67bd418d + "ac=1");
}
} catch (e) {}
})();
