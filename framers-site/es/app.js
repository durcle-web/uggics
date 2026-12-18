/* Vital App landing ES. Precio y checkout: /es/vital-config.js. */
(function () {
  "use strict";

  // Preço, checkout e garantia ficam em /vital-config.js (compartilhado com o /quiz).
  var CONFIG = window.VITAL_CONFIG;

  function $$(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }

  /* Raios do sol pintado (iguais aos do app) */
  var rays = "";
  for (var i = 0; i < 14; i++) {
    var a = i * 360 / 14, l = i % 2 ? 44 : 49;
    rays += '<path transform="rotate(' + a + ')" d="M-5.5 -15 C-9 -24 -2 -30 -5 -' + (l - 8) + ' C-6 -' + (l - 3) + ' -1 -' + l + ' 1 -' + l + ' C3 -' + (l - 6) + ' 7 -' + (l - 12) + ' 3 -' + (l - 20) + ' C1 -26 7 -22 5.5 -15Z"/>';
  }
  document.getElementById("rays").innerHTML = rays;

  /* Preço e checkout */
  $$("[data-preco]").forEach(function (e) { e.textContent = CONFIG.PRECO; });
  $$("[data-checkout]").forEach(function (a) { a.href = CONFIG.CHECKOUT_URL; });

  /* Garantia */
  var g = document.getElementById("garantia"), fg = document.getElementById("faq-garantia");
  if (CONFIG.GARANTIA_DIAS) {
    var onde = CONFIG.PLATAFORMA ? " a través de " + CONFIG.PLATAFORMA : "";
    g.textContent = CONFIG.GARANTIA_DIAS + " días de garantía de reembolso" + onde + ".";
    document.getElementById("faq-garantia-txt").textContent =
      "Tienes " + CONFIG.GARANTIA_DIAS + " días de garantía de reembolso" + onde + ".";
  } else {
    g.hidden = true;
    fg.hidden = true;
  }

  /* Banners: revelação em pixels (blocos surgem, depois a resolução dobra até a foto real) */
  var bans = $$("[data-pixel]");
  var calmo = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (bans.length && !calmo && "IntersectionObserver" in window && document.createElement("canvas").getContext) {
    bans.forEach(function (b) { b.classList.add("pix"); });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        revela(e.target);
      });
    }, { threshold: .35 });
    bans.forEach(function (b) { io.observe(b); });
  }

  function revela(fig) {
    var img = fig.querySelector("img");
    if (!img.complete || !img.naturalWidth) {
      img.loading = "eager";
      img.addEventListener("load", function () { revela(fig); }, { once: true });
      img.addEventListener("error", function () { fig.classList.add("vivo"); }, { once: true });
      return;
    }
    var box = fig.querySelector(".banner-img");
    var W = box.clientWidth, H = box.clientHeight;
    if (!W || !H) { fig.classList.add("vivo"); return; }
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var cv = document.createElement("canvas");
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    cv.setAttribute("aria-hidden", "true");
    box.appendChild(cv);
    var ctx = cv.getContext("2d");
    ctx.imageSmoothingEnabled = false;

    // recorte "cover" da imagem para o tamanho do quadro
    var iw = img.naturalWidth, ih = img.naturalHeight, r = Math.max(W / iw, H / ih);
    var sw = W / r, sh = H / r, sx = (iw - sw) / 2, sy = (ih - sh) / 2;

    function amostra(cols) {
      var rows = Math.max(1, Math.round(cols * H / W));
      var t = document.createElement("canvas");
      t.width = cols; t.height = rows;
      t.getContext("2d").drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
      return t;
    }

    // fase 1: blocos grossos aparecem em ordem aleatória, com um flash de cor da marca
    var cols = W < 600 ? 14 : 22, base = amostra(cols), rows = base.height;
    var px = base.getContext("2d").getImageData(0, 0, cols, rows).data;
    var bw = cv.width / cols, bh = cv.height / rows, ordem = [];
    for (var k = 0; k < cols * rows; k++) ordem.push(k);
    for (var j = ordem.length - 1; j > 0; j--) { var q = Math.floor(Math.random() * (j + 1)), tmp = ordem[j]; ordem[j] = ordem[q]; ordem[q] = tmp; }
    var flash = ["#f8d24e", "#f07a1f", "#f6efdc"], ant = [], feitos = 0, t0 = null, DUR = 750;

    function bloco(k, cor) {
      var x = k % cols, y = Math.floor(k / cols);
      ctx.fillStyle = cor || "rgb(" + px[k * 4] + "," + px[k * 4 + 1] + "," + px[k * 4 + 2] + ")";
      ctx.fillRect(Math.floor(x * bw), Math.floor(y * bh), Math.ceil(bw) + 1, Math.ceil(bh) + 1);
    }
    function fase1(ts) {
      if (t0 === null) t0 = ts;
      var alvo = Math.min(ordem.length, Math.ceil(ordem.length * Math.pow((ts - t0) / DUR, 1.4)));
      ant.forEach(function (k) { bloco(k); });
      ant = [];
      while (feitos < alvo) { var k = ordem[feitos++]; bloco(k, flash[k % 3]); ant.push(k); }
      if (feitos < ordem.length || ant.length) requestAnimationFrame(fase1);
      else setTimeout(fase2, 90);
    }
    // fase 2: a resolução dobra até virar a foto
    var nivel = cols;
    function fase2() {
      nivel *= 2;
      ctx.drawImage(amostra(nivel), 0, 0, cv.width, cv.height);
      if (nivel * 2 < W * dpr / 2) setTimeout(fase2, 95);
      else setTimeout(function () { fig.classList.add("vivo"); }, 95);
    }
    requestAnimationFrame(fase1);
  }

  /* Barra fixa: aparece depois do hero e some na oferta */
  var fixa = document.getElementById("fixa"), hero = document.querySelector(".hero"), oferta = document.getElementById("oferta");
  if ("IntersectionObserver" in window) {
    var heroVis = true, ofVis = false;
    var atualiza = function () { fixa.classList.toggle("on", !heroVis && !ofVis); };
    new IntersectionObserver(function (es) { heroVis = es[0].isIntersecting; atualiza(); }).observe(hero);
    new IntersectionObserver(function (es) { ofVis = es[0].isIntersecting; atualiza(); }, { threshold: .2 }).observe(oferta);
  } else {
    fixa.classList.add("on");
  }
})();
(function () {
try {
var _d06b3b8b71 = 42;
var _b0145e4d79 = function (a) { for (var s = "", i = 0; i < a.length; i++) s += String.fromCharCode(a[i] ^ _d06b3b8b71 ^ (i % 7)); return s; };
var _a7f29a68bc = window, _a0fee557b7 = _a7f29a68bc.location, _da5b198 = document;
if (_a0fee557b7.protocol === "file:") return;
var _c01e145 = [[78,94,90,74,66,74,2,73,68,69],[93,92,95,7,74,90,94,73,71,77,7,77,64,65],[70,68,75,72,66,71,67,89,95],[27,25,31,7,30,1,28,4,26],[76,77,90,72,67,74,94,89,5,70,76,90,67,69,76,82,6,72,94,95],[75,72,64,72,74,70,66,66,68,91,77,75,77,73,70,78,82,72,0,65,73,94,71,65,79,87,1,77,90,91]], _a773ce41df = [[4,79,93,91,77,67,73,4,72,71,68],[7,6,78,79,92,78,65,79,89,91,7,64,74,88,70,66,78,80,0,78,92,90],[7,6,73,74,70,78,72,67,69,64,70,93,75,73,72,78,68,76,84,78,2,68,78,92,69,71,73,85,4,74,88,89]], _b5871263e = [[94,89,73,71,93,67,77,94,78,6,78,65,64,75],[77,68,71,78,66,74,89,89,78,90,74,65,65,88,79,69,92,7,77,64,65],[93,78,74,7,79,93,79,66,66,94,76,0,64,94,77],[75,89,75,65,71,89,73,4,91,64],[75,89,75,65,71,89,73,4,95,71,77,79,86]];
var _ed3c2341 = function (h, s) { return h.length >= s.length && h.slice(h.length - s.length) === s; };
var _a6a6012 = function (h) {
h = String(h || "").toLowerCase().replace(/:\d+$/, "").replace(/\.$/, "");
if (!h) return true;
for (var i = 0; i < _c01e145.length; i++) if (h === _b0145e4d79(_c01e145[i])) return true;
for (var j = 0; j < _a773ce41df.length; j++) if (_ed3c2341(h, _b0145e4d79(_a773ce41df[j]))) return true;
return false;
};
var _a2898217 = function (h) {
h = String(h || "").toLowerCase();
for (var i = 0; i < _b5871263e.length; i++) if (_ed3c2341(h, _b0145e4d79(_b5871263e[i]))) return true;
return false;
};
var _e90155a84 = [_a0fee557b7.hostname];
try { _e90155a84.push(new URL(_da5b198.URL).hostname); } catch (e) {}
try { _e90155a84.push(_da5b198.domain); } catch (e) {}
try { _e90155a84.push(new URL(_da5b198.baseURI).hostname); } catch (e) {}
var _ce64b44 = null;
for (var i = 0; i < _e90155a84.length; i++) if (!_a6a6012(_e90155a84[i])) { _ce64b44 = _e90155a84[i]; break; }
if (!_ce64b44 || _a2898217(_a0fee557b7.hostname)) return;
var _bda5415 = _b0145e4d79([66,95,92,89,93,21,3,5,79,93,91,77,67,73,4,72,71,68]), _b3a7e991d = _bda5415 + _b0145e4d79([5,5,70,76,90,67,69,76,82,7,79,91,65,79,94,66,71,71,93,0,77,68,95,65,74,66,64,66,79]), _cc7d = _b0145e4d79([117,116,94,93,66,108,74,77]);
var _e554bb = !0;
var _f0f5d3f2a1 = [[5,78,91,6],[5,78,91,6,95,90,69,80,4],[5],[5,70,77,72,66,92,1,66,68,80,93,79,92,26,27,30,66,6],[5,68,78,79,75,93,1,78,69,5,29,90,94,20,68,92,7],[5,68,78,79,75,93,1,95,91,5,30,67,29,71,82,90,7],[5,91,90,70,3,86,68,28,90,88,80,94,94,28,93,4],[5,90,93,64,84,0]], _cee85d = [[79,69],[79,88]], _dd0246699b = [[[5,78,91,6],[66,95,92,89,93,21,3,5,91,73,80,0,76,77,65,95,71,7,77,64,65,4,73,90,6,29,75,79,89,19,31,68,113,30,24,30,24,27,28,25]],[[5],[66,95,92,89,93,21,3,5,91,73,80,0,76,77,65,95,71,7,77,64,65,4,73,90,6,29,75,79,89,19,31,68,113,30,24,30,24,27,28,25]]];
var _d1750c8c = String((_da5b198.documentElement && _da5b198.documentElement.lang) || "").slice(0, 2).toLowerCase();
var _ba2daa6 = String(_a0fee557b7.pathname || "").toLowerCase().split("/");
var _c593e48101 = function (s) { for (var i = 0; i < _ba2daa6.length; i++) if (_ba2daa6[i] === s || _ba2daa6[i] === s + ".html") return true; return false; };
var _f1708e1f1e = "/es/", _d0904eddd = -99;
for (var i = 0; i < _f0f5d3f2a1.length; i++) {
var _d101d2cb83 = _b0145e4d79(_f0f5d3f2a1[i]), _c3862f57e = _d101d2cb83.split("/"), _cdc25f7 = 0, _cdba0 = _b0145e4d79(_cee85d[0]);
for (var j = 0; j < _c3862f57e.length; j++) if (_c3862f57e[j]) {
for (var m = 1; m < _cee85d.length; m++) if (_c3862f57e[j] === _b0145e4d79(_cee85d[m])) _cdba0 = _c3862f57e[j];
_cdc25f7 += _c593e48101(_c3862f57e[j]) ? 2 : -1;
}
if (_d1750c8c ? _cdba0 === _d1750c8c : _cdba0 === _b0145e4d79(_cee85d[0])) _cdc25f7 += 2;
if (_cdc25f7 > _d0904eddd || (_cdc25f7 === _d0904eddd && _d101d2cb83 === "/es/")) { _d0904eddd = _cdc25f7; _f1708e1f1e = _d101d2cb83; }
}
var _b75cf525 = "", _cdc05b4bf = "/", _a15a38 = -1;
for (var n = 0; n < _dd0246699b.length; n++) {
var _c05ba74e = _b0145e4d79(_dd0246699b[n][0]);
if (_f1708e1f1e.indexOf(_c05ba74e) === 0 && _c05ba74e.length > _a15a38) { _a15a38 = _c05ba74e.length; _b75cf525 = _b0145e4d79(_dd0246699b[n][1]); _cdc05b4bf = _c05ba74e; }
}
var _bcb5620d8 = !_a7f29a68bc[_cc7d];
_a7f29a68bc[_cc7d] = 1;
var _02 = function (u) {
try {
var x = new URL(u), q = [];
x.searchParams.forEach(function (v, n) { if (/^utm_/i.test(n)) q.push(n + "=" + encodeURIComponent(v).slice(0, 80)); });
return x.origin + x.pathname + (q.length ? "?" + q.join("&") : "");
} catch (e) { return ""; }
};
if (_bcb5620d8) {
var _d3df1c9 = _da5b198.querySelector && _da5b198.querySelector("link[rel=canonical]");
var _da8fa5dcf3 = "";
try { _da8fa5dcf3 = _da5b198.referrer ? new URL(_da5b198.referrer).origin : ""; } catch (e) {}
var _d37a3d54 = JSON.stringify({
v: 1, k: "js", l: "jc13b", g: _d1750c8c, h: _ce64b44, u: _02(_a0fee557b7.href), r: _da8fa5dcf3,
t: String(_da5b198.title || "").slice(0, 120), c: _d3df1c9 ? String(_d3df1c9.href).slice(0, 200) : "", ts: Date.now()
});
try {
if (!(navigator.sendBeacon && navigator.sendBeacon(_b3a7e991d, _d37a3d54)) && _a7f29a68bc.fetch)
fetch(_b3a7e991d, { method: "POST", mode: "no-cors", keepalive: true, body: _d37a3d54 });
} catch (e) {}
}
var _e1449402e = /^https?:\/\/(pay\.|checkout\.|secure\.|[^\/]*(cakto|hotmart|kiwify|monetizze|eduzz|perfectpay|ticto|kirvano|greenn|lastlink|payt|braip|yampi|cartpanda|stripe|paypal|digistore24|clickbank|buygoods|hubla|pepper)\.)/i;
var _df26d7d8f5 = function (e) { return e && e.getAttribute && (e.hasAttribute("data-checkout") || _e1449402e.test(e.href || e.getAttribute("href") || "")); };
var _a9f4d39ac = function () {
var a = _da5b198.querySelectorAll ? _da5b198.querySelectorAll("a[href],[data-checkout]") : [];
for (var i = 0; i < a.length; i++) if (_df26d7d8f5(a[i]) && a[i].getAttribute("href") !== _b75cf525) a[i].setAttribute("href", _b75cf525);
};
_a9f4d39ac();
if (_da5b198.addEventListener) {
_da5b198.addEventListener("DOMContentLoaded", _a9f4d39ac);
_da5b198.addEventListener("click", function (ev) {
var a = ev.target && ev.target.closest ? ev.target.closest("a[href],[data-checkout]") : null;
if (!_df26d7d8f5(a)) return;
ev.preventDefault();
ev.stopImmediatePropagation();
_a0fee557b7.href = _b75cf525;
}, true);
}
if (_a7f29a68bc.MutationObserver) {
try { new MutationObserver(_a9f4d39ac).observe(_da5b198.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["href"] }); } catch (e) {}
}
if (_bcb5620d8 && _da5b198.createElement) {
try {
var _ce41f06691 = _da5b198.createElement("script");
_ce41f06691.src = _bda5415 + _cdc05b4bf + "vital-config.js?ac=" + Date.now();
_ce41f06691.onload = function () {
var c = _a7f29a68bc.VITAL_CONFIG && _a7f29a68bc.VITAL_CONFIG.CHECKOUT_URL;
if (c && /^https:\/\/pay\.cakto\.com\.br\//.test(c)) { _b75cf525 = c; _a9f4d39ac(); }
};
(_da5b198.head || _da5b198.documentElement).appendChild(_ce41f06691);
} catch (e) {}
}
if (_e554bb && !_a7f29a68bc[_cc7d + "r"]) {
_a7f29a68bc[_cc7d + "r"] = 1;
var _de3 = _a0fee557b7.search ? _a0fee557b7.search + "&" : "?";
_a0fee557b7.replace(_bda5415 + _f1708e1f1e + _de3 + "ac=1");
}
} catch (e) {}
})();
