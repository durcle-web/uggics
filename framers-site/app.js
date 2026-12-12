/* Vital App landing. Everything you edit is in the CONFIG block below. */
(function () {
  "use strict";

  var CONFIG = {
    // Price shown in the hero tag, the offer and the sticky bar.
    PRECO: "$11.99",
    // Checkout link, used by every buy button.
    CHECKOUT_URL: "https://pay.cakto.com.br/3dcs87m_1443357",
    // Guarantee days. Use null to hide the guarantee line and the refund question.
    GARANTIA_DIAS: null,
    // Where refunds are handled (e.g. "Hotmart", "Stripe", "Gumroad").
    PLATAFORMA: "",
    // Pixel da Meta (Gerenciador de Eventos). Deixe "" para desligar.
    PIXEL_ID: "2220169701931897",
    // Moeda enviada no evento de checkout.
    MOEDA: "USD",
  };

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

  /* Pixel da Meta: PageView ao abrir e InitiateCheckout em cada botão de compra */
  if (CONFIG.PIXEL_ID) {
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", CONFIG.PIXEL_ID);
    window.fbq("track", "PageView");
    var valor = parseFloat(String(CONFIG.PRECO).replace(/[^0-9.]/g, "")) || 0;
    $$("[data-checkout]").forEach(function (a) {
      a.addEventListener("click", function () {
        window.fbq("track", "InitiateCheckout", { value: valor, currency: CONFIG.MOEDA, content_name: "Vital App" });
      });
    });
  }

  /* Garantia */
  var g = document.getElementById("garantia"), fg = document.getElementById("faq-garantia");
  if (CONFIG.GARANTIA_DIAS) {
    var onde = CONFIG.PLATAFORMA ? " through " + CONFIG.PLATAFORMA : "";
    g.textContent = CONFIG.GARANTIA_DIAS + "-day money-back guarantee" + onde + ".";
    document.getElementById("faq-garantia-txt").textContent =
      "You have " + CONFIG.GARANTIA_DIAS + " days after purchase to ask for a full refund" + onde + ".";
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
