/* Marmita na Cesta: comportamento da landing (/marmita).
 * Botão fixo no celular, checkout da Hotmart em overlay, pixel da Meta e campos opcionais.
 * Não há contagem regressiva nem urgência: a oferta não tem prazo.
 *
 * TUDO O QUE O VINICIUS PREENCHE FICA NESTE BLOCO (CONFIG). Mais nada neste arquivo precisa mudar.
 */
(function () {
  "use strict";

  var CONFIG = {
    // Checkout da Hotmart usado por TODOS os botões da página.
    CHECKOUT_URL: "https://pay.hotmart.com/X105105907P?off=gurj44tu&checkoutMode=10",

    // Pixel novo da Meta. Único lugar onde o ID aparece.
    // Enquanto for "[PIXEL_ID]", nenhum script da Meta é carregado.
    PIXEL_ID: "[PIXEL_ID]",

    // Opcionais. Enquanto forem placeholder (começam com "["), o item fica escondido na página.
    SUPPORT_EMAIL: "[EMAIL DE SUPORTE A DEFINIR]",
    COMPANY: "[NOME DA EMPRESA OU CNPJ A DEFINIR]",
    PRICE_END_DATE: "[DATA REAL A DEFINIR]", // ex.: "15/12/2026". Só preencha se o fim do preço for real.

    // Links do rodapé. "#" até as páginas existirem.
    TERMS_URL: "#",
    PRIVACY_URL: "#",
  };

  // Dados do produto para o pixel (fatos da oferta).
  var CONTENT = {
    content_name: "Marmita na Cesta",
    content_type: "product",
    content_ids: ["marmita-na-cesta"],
    value: 27.9,
    currency: "BRL",
  };

  function isSet(v) {
    return typeof v === "string" && v.trim() !== "" && v.trim().charAt(0) !== "[";
  }
  function $(sel) {
    return document.querySelector(sel);
  }

  /* ---------- Campos opcionais ---------- */
  if (isSet(CONFIG.COMPANY)) {
    var c = $("#company");
    if (c) c.textContent = CONFIG.COMPANY;
  }
  if (isSet(CONFIG.SUPPORT_EMAIL)) {
    var line = $("#support-line"),
      mail = $("#support-mail");
    if (line && mail) {
      mail.textContent = CONFIG.SUPPORT_EMAIL;
      mail.href = "mailto:" + CONFIG.SUPPORT_EMAIL;
      line.hidden = false;
    }
  }
  if (isSet(CONFIG.PRICE_END_DATE)) {
    var until = $("#price-until");
    if (until) {
      until.textContent = "Preço de lançamento até " + CONFIG.PRICE_END_DATE;
      until.hidden = false;
    }
  }
  var terms = $("#link-terms"),
    priv = $("#link-privacy");
  if (terms) terms.href = CONFIG.TERMS_URL;
  if (priv) priv.href = CONFIG.PRIVACY_URL;

  /* ---------- Pixel da Meta (só com ID real) ---------- */
  var PIXEL_ON = /^\d{8,20}$/.test(CONFIG.PIXEL_ID);
  var fired = {};

  if (PIXEL_ON) {
    (function (w, d, tag, src) {
      if (w.fbq) return;
      var f = (w.fbq = function () {
        f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments);
      });
      if (!w._fbq) w._fbq = f;
      f.push = f;
      f.loaded = true;
      f.version = "2.0";
      f.queue = [];
      var s = d.createElement(tag);
      s.async = true;
      s.src = src;
      var first = d.getElementsByTagName(tag)[0];
      first.parentNode.insertBefore(s, first);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", CONFIG.PIXEL_ID);
  }

  function track(name, params, custom) {
    if (!PIXEL_ON) return;
    window.fbq(custom ? "trackCustom" : "track", name, params || {});
  }
  function once(key, name) {
    if (fired[key]) return;
    fired[key] = 1;
    track(name);
  }

  track("PageView");
  track("ViewContent", CONTENT);

  window.addEventListener(
    "scroll",
    function () {
      var p = (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight;
      if (p > 0.5) once("s50", "Scroll50");
      if (p > 0.9) once("s90", "Scroll90");
    },
    { passive: true }
  );
  setTimeout(function () {
    once("t30", "TimeOnPage30s");
  }, 30000);

  /* ---------- Botão fixo no celular (aparece depois de ~700px) ---------- */
  var sticky = $("#sticky-cta");
  if (sticky) {
    var upd = function () {
      sticky.classList.toggle("show", window.scrollY > 700);
    };
    window.addEventListener("scroll", upd, { passive: true });
    upd();
  }

  /* ---------- Checkout da Hotmart (overlay) ---------- */
  function checkoutUrl() {
    try {
      var u = new URL(CONFIG.CHECKOUT_URL);
      var q = new URLSearchParams(location.search);
      q.forEach(function (v, k) {
        // repassa utm_*, src e sck da URL atual ao checkout
        if (k.indexOf("utm_") === 0 || k === "src" || k === "sck") u.searchParams.set(k, v);
      });
      return u.toString();
    } catch (e) {
      return CONFIG.CHECKOUT_URL;
    }
  }

  // Todos os botões usam o mesmo checkout. O href serve de apoio (abrir em nova aba, etc.).
  var ctas = document.querySelectorAll("a[data-cta]");
  for (var i = 0; i < ctas.length; i++) ctas[i].href = checkoutUrl();

  function loadScript(src) {
    return new Promise(function (res, rej) {
      var s = document.createElement("script");
      s.src = src;
      s.onload = function () {
        res();
      };
      s.onerror = function () {
        s.remove();
        rej(new Error("Checkout unavailable"));
      };
      document.head.appendChild(s);
    });
  }
  function loadCss(href) {
    if (document.querySelector('link[href="' + href + '"]')) return;
    var l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = href;
    document.head.appendChild(l);
  }
  var loading;
  function loadWidget() {
    if (window.jQuery && window.jQuery.fancybox) return Promise.resolve();
    if (!loading) {
      loading = (async function () {
        loadCss("https://static.hotmart.com/css/hotmart-fb.min.css");
        loadCss("https://static.hotmart.com/checkout/fancybox/jquery.fancybox.min.css");
        if (!window.jQuery) await loadScript("https://static.hotmart.com/checkout/jquery/jquery-3.2.1.min.js");
        if (!(window.jQuery && window.jQuery.fancybox))
          await loadScript("https://static.hotmart.com/checkout/fancybox/jquery.fancybox.min.js");
      })().catch(function (e) {
        loading = undefined;
        throw e;
      });
    }
    return loading;
  }

  var opening = false;
  async function openCheckout(loc) {
    if (opening) return;
    opening = true;
    var url = checkoutUrl();
    var timer;
    try {
      await Promise.race([
        loadWidget(),
        new Promise(function (_, rej) {
          timer = setTimeout(function () {
            rej(new Error("Checkout timeout"));
          }, 8000);
        }),
      ]);
      var fb = window.jQuery && window.jQuery.fancybox;
      if (!fb) throw new Error("Checkout unavailable");
      var counted = false;
      fb.open(
        { src: url, type: "iframe" },
        {
          afterLoad: function () {
            // InitiateCheckout só quando o overlay abre de verdade
            if (counted) return;
            counted = true;
            track("InitiateCheckout", Object.assign({ cta_location: loc }, CONTENT));
          },
          toolbar: false,
          smallBtn: true,
          iframe: { css: { width: "600px" }, attr: { allowpaymentrequest: "true", title: "Pagamento Hotmart" } },
        }
      );
    } catch (e) {
      window.location.assign(url);
    } finally {
      if (timer) clearTimeout(timer);
      opening = false;
    }
  }

  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("a[data-cta]");
    if (!a) return;
    ev.preventDefault();
    var loc = a.getAttribute("data-loc") || "cta";
    track("ClickCTA", Object.assign({ cta_location: loc }, CONTENT), true);
    openCheckout(loc);
  });
})();
