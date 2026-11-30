/* Glow Up Challenge — páginas /en /uk /es /in /it
 * Pixel da Meta, contagem regressiva, botão fixo e checkout Hotmart.
 * Mesmo comportamento do site anterior: ClickCTA no clique e InitiateCheckout
 * só quando o overlay da Hotmart abre; sck (país) e utm_* repassados ao link.
 */
(function () {
  "use strict";

  var PIXELS = ["1817580416258631", "1525335515584061"];
  var CHECKOUT = "https://pay.hotmart.com/X105105907P?checkoutMode=2&off=lkpibdcw";
  var CONTENT = {
    content_name: "Glow Up Challenge",
    content_type: "product",
    content_ids: ["glow-up-challenge"],
  };

  /* ---------- Meta Pixel ---------- */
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

  PIXELS.forEach(function (id) {
    window.fbq("init", id);
  });
  window.fbq("track", "PageView");
  window.fbq("track", "ViewContent", CONTENT);

  var fired = {};
  function once(key, name) {
    if (fired[key]) return;
    fired[key] = 1;
    window.fbq("track", name);
  }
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

  /* ---------- Contagem regressiva (10:15) ---------- */
  var cd = document.getElementById("countdown");
  if (cd) {
    var left = 10 * 60 + 15;
    var tick = function () {
      var mm = String(Math.floor(left / 60)).padStart(2, "0");
      var ss = String(left % 60).padStart(2, "0");
      cd.textContent = mm + " : " + ss;
      if (left > 0) left -= 1;
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ---------- Botão fixo (celular) ---------- */
  var sticky = document.getElementById("sticky-cta");
  if (sticky) {
    var upd = function () {
      var show = window.scrollY > 700;
      sticky.classList.toggle("translate-y-0", show);
      sticky.classList.toggle("translate-y-full", !show);
    };
    window.addEventListener("scroll", upd, { passive: true });
    upd();
  }

  /* ---------- Checkout Hotmart (overlay) ---------- */
  function checkoutUrl() {
    try {
      var u = new URL(CHECKOUT);
      var q = new URLSearchParams(location.search);
      var country = q.get("country");
      try {
        if (country) sessionStorage.setItem("fr_country", country);
        else country = sessionStorage.getItem("fr_country");
      } catch (e) {}
      if (country) u.searchParams.set("sck", country.toUpperCase());
      q.forEach(function (v, k) {
        if (k.indexOf("utm_") === 0) u.searchParams.set(k, v);
      });
      return u.toString();
    } catch (e) {
      return CHECKOUT;
    }
  }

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
            if (counted) return;
            counted = true;
            window.fbq("track", "InitiateCheckout", Object.assign({ cta_location: loc }, CONTENT));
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
    var a = ev.target.closest && ev.target.closest("a.hotmart__button-checkout");
    if (!a) return;
    ev.preventDefault();
    var loc = (document.documentElement.lang || "") + ":cta";
    window.fbq("trackCustom", "ClickCTA", Object.assign({ cta_location: loc }, CONTENT));
    openCheckout(loc);
  });
})();
