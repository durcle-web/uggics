/* Grupo de Ofertas: dados e comportamento da página.
 * TUDO o que você edita está no bloco CONFIG abaixo.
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

    // Estatísticas. Use só números reais do seu grupo.
    NUMEROS: [
      { valor: "200.000+", nome: "participantes" },
      { valor: "100+", nome: "ofertas diárias" },
      { valor: "150+", nome: "lojas parceiras" },
      { valor: "30+", nome: "categorias" },
    ],

    // Lojas (aparecem como nome escrito, sem logo de terceiros).
    LOJAS: ["Amazon", "Magalu", "KaBuM", "Shopee", "AliExpress"],

    // Últimas ofertas publicadas. Preencha com ofertas reais.
    // loja: nome da loja (ou "" se não souber); preco: "R$ 0.000,00" (ou null); obs: "no Pix", etc.
    OFERTAS: [
      { loja: "", produto: "PlayStation 5", preco: "R$ 3.337,77", obs: "no Pix" },
      { loja: "", produto: "Samsung Galaxy S25 FE", preco: null, obs: "" },
      { loja: "", produto: "Controle 8BitDo", preco: null, obs: "" },
      { loja: "", produto: "iPhone Air", preco: null, obs: "" },
      { loja: "", produto: "Headset HyperX", preco: null, obs: "" },
    ],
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

  /* Números */
  var num = $("#numeros");
  if (num) CONFIG.NUMEROS.forEach(function (n) {
    var d = el("div", "numero");
    d.appendChild(el("div", "valor pontos", n.valor));
    d.appendChild(el("div", "nome", n.nome));
    num.appendChild(d);
  });

  /* Lojas */
  var lojas = $("#lojas");
  if (lojas) CONFIG.LOJAS.forEach(function (l) { lojas.appendChild(el("div", "loja", l)); });

  /* Ofertas */
  var lista = $("#lista-ofertas");
  if (lista) CONFIG.OFERTAS.forEach(function (o) {
    var c = el("article", "oferta");
    if (o.loja) c.appendChild(el("span", "loja-tag", o.loja));
    c.appendChild(el("h3", null, o.produto));
    if (o.preco) {
      var p = el("div", "preco", o.preco + " ");
      if (o.obs) p.appendChild(el("small", null, o.obs));
      c.appendChild(p);
    } else {
      c.appendChild(el("div", "sem-preco", "Preço atualizado no grupo"));
    }
    var b = el("a", "btn btn-azul", "Ver no grupo");
    b.href = linkGrupo; b.target = "_blank"; b.rel = "noopener";
    c.appendChild(b);
    lista.appendChild(c);
  });

  /* Ícones em matriz de pontos, no estilo do context.dev */
  var ICONES = {
    porta:  [".......", "...#...", "....#..", "#######", "....#..", "...#...", "......."],
    sino:   ["...#...", "..###..", ".#####.", ".#####.", ".#####.", "#######", "...#..."],
    sacola: ["..###..", ".#...#.", "#######", "#######", "#######", "#######", "#######"],
    check:  [".......", "......#", ".....#.", "#...#..", ".#.#...", "..#....", "......."],
    telas:  ["######.", "#....#.", "#....#.", "######.", "..##...", ".####..", "......."],
    pessoa: ["..###..", "..###..", "..###..", ".......", ".#####.", "#######", "#######"],
    cupom:  ["##...#.", "##..#..", "...#...", "..#....", ".#..##.", "#...##.", "......."],
  };
  var NS = "http://www.w3.org/2000/svg";
  document.querySelectorAll("svg[data-ico]").forEach(function (svg) {
    var mapa = ICONES[svg.getAttribute("data-ico")];
    if (!mapa) return;
    svg.setAttribute("viewBox", "0 0 56 56");
    svg.setAttribute("aria-hidden", "true");
    for (var y = 0; y < 7; y++) for (var x = 0; x < 7; x++) {
      var c = document.createElementNS(NS, "circle");
      c.setAttribute("cx", 4 + x * 8);
      c.setAttribute("cy", 4 + y * 8);
      var cheio = mapa[y].charAt(x) === "#";
      c.setAttribute("r", cheio ? 3.3 : 2.6);
      if (!cheio) c.setAttribute("class", "vazio");
      svg.appendChild(c);
    }
  });

  /* Botão fixo no celular */
  var fixo = $("#fixo");
  if (fixo) {
    var upd = function () { fixo.classList.toggle("mostra", window.scrollY > 700); };
    window.addEventListener("scroll", upd, { passive: true });
    upd();
  }
})();
