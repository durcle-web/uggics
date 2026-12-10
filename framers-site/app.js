/* Vital App landing. Everything you edit is in the CONFIG block below. */
(function () {
  "use strict";

  var CONFIG = {
    // Price shown in the hero tag, the offer and the sticky bar.
    PRECO: "$XX",
    // Checkout link, used by every buy button.
    CHECKOUT_URL: "https://pay.cakto.com.br/3dcs87m_1443357",
    // Guarantee days. Use null to hide the guarantee line and the refund question.
    GARANTIA_DIAS: null,
    // Where refunds are handled (e.g. "Hotmart", "Stripe", "Gumroad").
    PLATAFORMA: "",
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
