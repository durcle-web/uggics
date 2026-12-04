/* Grupo de Ofertas: dados e comportamento da página.
 * Página de uma tela só. TUDO o que você edita está no bloco CONFIG abaixo.
 */
(function () {
  "use strict";

  var CONFIG = {
    // Link de convite do grupo no WhatsApp. Usado em TODOS os botões "Entrar".
    WHATSAPP_URL: "https://chat.whatsapp.com/SEU_CODIGO_AQUI",

    // Palavras que giram no título "As melhores promoções de ..."
    PALAVRAS: ["games", "eletrônicos", "smartphones", "notebooks", "casa"],

    // "47 pessoas online agora". Use um número real. Coloque null para esconder.
    ONLINE: 47,
  };

  function $(s) { return document.querySelector(s); }
  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }
  var linkGrupo = CONFIG.WHATSAPP_URL;

  /* Botões do WhatsApp */
  document.querySelectorAll("[data-wpp]").forEach(function (a) {
    a.href = linkGrupo;
    a.target = "_blank";
    a.rel = "noopener";
  });

  /* Palavra que gira no título (digitando e apagando) */
  var giro = $("#giro");
  var reduz = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (giro && CONFIG.PALAVRAS.length > 1 && !reduz) {
    var i = 0, j = CONFIG.PALAVRAS[0].length, apagando = true;
    var passo = function () {
      var w = CONFIG.PALAVRAS[i];
      if (apagando) {
        j--;
        if (j <= 0) { apagando = false; i = (i + 1) % CONFIG.PALAVRAS.length; j = 0; }
      } else {
        j++;
        if (j >= CONFIG.PALAVRAS[i].length) { apagando = true; giro.textContent = CONFIG.PALAVRAS[i]; return setTimeout(passo, 1800); }
      }
      giro.textContent = CONFIG.PALAVRAS[i].slice(0, Math.max(j, 0)) || " ";
      setTimeout(passo, apagando ? 55 : 95);
    };
    setTimeout(passo, 1800);
  }

  /* Pessoas online (número fixo vindo do CONFIG; sem variação inventada) */
  var on = $("#online");
  if (on) {
    if (CONFIG.ONLINE == null) on.hidden = true;
    else $("#online-n").textContent = CONFIG.ONLINE;
  }

})();
