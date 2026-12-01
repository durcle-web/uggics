/* Foco de Férias: comportamento da landing.
 * 1) InitiateCheckout no clique de qualquer botão de compra, e só então segue para a Hubla.
 * 2) Barra fixa de baixo no celular, que aparece depois de rolar a página.
 * Sem contador, sem pop up, sem urgência.
 */
(function () {
  "use strict";

  var PRODUTO = {
    content_name: "Foco de Férias",
    content_type: "product",
    value: 19.9,
    currency: "BRL",
  };

  // Clique nos botões de compra: dispara o evento e abre o checkout na mesma aba.
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("a[data-checkout]");
    if (!a) return;
    // Ctrl/Cmd + clique ou botão do meio: deixa o navegador abrir em nova aba normalmente.
    if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button === 1) {
      if (typeof window.fbq === "function") window.fbq("track", "InitiateCheckout", PRODUTO);
      return;
    }
    ev.preventDefault();
    var destino = a.href;
    var foi = false;
    function seguir() {
      if (foi) return;
      foi = true;
      window.location.href = destino;
    }
    if (typeof window.fbq === "function") {
      window.fbq("track", "InitiateCheckout", PRODUTO);
      // Pequena espera para o evento sair antes de trocar de página.
      setTimeout(seguir, 300);
    } else {
      seguir();
    }
  });

  // Barra fixa de baixo (só aparece no celular, pelo CSS).
  var barra = document.getElementById("barra-baixo");
  if (barra) {
    var atualiza = function () {
      barra.classList.toggle("mostra", window.scrollY > 600);
    };
    window.addEventListener("scroll", atualiza, { passive: true });
    atualiza();
  }
})();
