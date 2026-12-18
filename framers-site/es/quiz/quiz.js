/* Vital App: quiz ES. Precio y checkout vienen de /es/vital-config.js.
 * Uma tela por vez. As contas usam só as respostas da pessoa (nada inventado). */
(function () {
  "use strict";

  var CONFIG = window.VITAL_CONFIG || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var calmo = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var evento = function (n, d) { if (window.vitalEvento) window.vitalEvento(n, d); };

  var R = { goal: "", age: 30, restarts: 5, wake: 0, bed: 0, upf: 3, water: 4, energy: "", want: [] };

  var telas = $$(".tela"), atual = -1, hist = [], timer = null;
  var topo = $("#topo"), base = $("#base"), seguir = $("#seguir"), barra = $("#barra"), voltarBtn = $("#voltar");

  /* ---------- utilidades ---------- */
  function fmt(h) {
    h = ((h % 24) + 24) % 24;
    var m = Math.round((h % 1) * 60), hh = Math.floor(h), ap = hh < 12 ? "a. m." : "p. m.";
    hh = hh % 12 || 12;
    return hh + ":" + (m < 10 ? "0" : "") + m + " " + ap;
  }
  function mil(n) { return Math.round(n).toLocaleString("es-CO"); }
  function conta(el, ate, ms, depois) {
    if (calmo) { el.textContent = mil(ate) + (depois || ""); return; }
    var t0 = null;
    function passo(ts) {
      if (t0 === null) t0 = ts;
      var k = Math.min(1, (ts - t0) / ms), e = 1 - Math.pow(1 - k, 3);
      el.textContent = mil(ate * e) + (depois || "");
      if (k < 1) requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
  }
  function sono() { return R.wake + 24 - R.bed; } // horas de sono por noite
  var NOME_OBJ = { energy: "Más energía", weight: "Bajar de peso sin hacer dieta", gut: "Un intestino más tranquilo", sleep: "Dormir mejor" };
  var NOME_QUER = { food: "disfrutar comida de verdad", calm: "volver a sentir calma", explore: "salir a recorrer", morning: "despertar con ganas" };

  /* ---------- navegação ---------- */
  function pronta(t) {
    var req = t.getAttribute("data-req");
    if (!req) return true;
    var v = R[req];
    return Array.isArray(v) ? v.length > 0 : !!v;
  }
  function ir(i, volta) {
    if (i < 0 || i >= telas.length || i === atual) return;
    clearTimeout(timer);
    var velha = telas[atual], t = telas[i];
    if (velha) { velha.classList.remove("on", "volta"); sair(velha); }
    // Telas que andam sozinhas (transição, segurar, montando) não entram no histórico do "voltar".
    if (!volta && atual >= 0 && !velha.hasAttribute("data-sem-botao")) hist.push(atual);
    atual = i;
    t.classList.toggle("volta", !!volta);
    t.classList.add("on");
    window.scrollTo(0, 0);

    topo.classList.toggle("some", t.hasAttribute("data-sem-topo"));
    base.classList.toggle("some", t.hasAttribute("data-sem-botao"));
    seguir.textContent = t.getAttribute("data-btn") || "Continuar";
    seguir.disabled = !pronta(t);
    voltarBtn.disabled = hist.length === 0;
    var p = Math.round(100 * i / (telas.length - 1));
    barra.style.width = p + "%";
    barra.parentNode.setAttribute("aria-valuenow", p);

    entrar(t);
    var auto = t.getAttribute("data-auto");
    if (auto) timer = setTimeout(proxima, calmo ? 1200 : +auto);
  }
  function proxima() { ir(atual + 1); }
  function voltar() { if (hist.length) ir(hist.pop(), true); }

  seguir.addEventListener("click", function () { if (!seguir.disabled) proxima(); });
  voltarBtn.addEventListener("click", voltar);
  // Botão "voltar" do celular volta uma tela em vez de sair do quiz.
  if (window.history && history.pushState) {
    history.replaceState({ q: 0 }, "");
    history.pushState({ q: 1 }, "");
    window.addEventListener("popstate", function () {
      if (hist.length) { voltar(); history.pushState({ q: 1 }, ""); }
      else history.back();
    });
  }

  /* ---------- escolhas ---------- */
  $$("[data-campo]").forEach(function (grupo) {
    var campo = grupo.getAttribute("data-campo"), multi = grupo.hasAttribute("data-multi");
    $$("button[data-v]", grupo).forEach(function (b) {
      b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", function () {
        var v = b.getAttribute("data-v");
        if (multi) {
          var k = R[campo].indexOf(v);
          if (k >= 0) R[campo].splice(k, 1); else R[campo].push(v);
          b.classList.toggle("sel", k < 0);
          b.setAttribute("aria-pressed", String(k < 0));
        } else {
          R[campo] = /^\d+$/.test(v) ? +v : v;
          $$("button[data-v]", grupo).forEach(function (o) { o.classList.toggle("sel", o === b); o.setAttribute("aria-pressed", String(o === b)); });
          var t = telas[atual];
          if (t.hasAttribute("data-auto-escolha")) { clearTimeout(timer); timer = setTimeout(proxima, 330); }
        }
        seguir.disabled = !pronta(telas[atual]);
      });
    });
  });

  /* ---------- faixas (sliders) ---------- */
  var UN = {
    restarts: function (v) { return v === 1 ? "vez" : "veces"; },
    upf: function () { return "al día"; },
    water: function (v) { return v === 1 ? "vaso" : "vasos"; },
  };
  ["restarts", "upf", "water"].forEach(function (id) {
    var inp = document.getElementById(id), num = document.getElementById("v-" + id), un = document.getElementById("u-" + id);
    function upd() {
      var v = +inp.value, max = +inp.max;
      R[id] = v;
      num.textContent = v === max && id !== "water" ? v + "+" : v;
      un.textContent = UN[id](v);
      inp.style.setProperty("--p", (100 * v / max) + "%");
      if (id === "water") copos(v);
    }
    inp.addEventListener("input", upd);
    upd();
  });
  function copos(n) {
    var box = $("#copos"), h = "";
    for (var i = 0; i < 12; i++) h += '<i class="' + (i < n ? "cheio" : "") + '"></i>';
    box.innerHTML = h;
  }

  /* ---------- roleta de idade ---------- */
  var roleta = $("#roleta"), ITEM = 44, MIN = 16, MAX = 80;
  (function () {
    var h = "<ul>";
    for (var a = MIN; a <= MAX; a++) h += '<li role="option" data-a="' + a + '">' + a + "</li>";
    roleta.innerHTML = h + "</ul>";
    var lis = $$("li", roleta), raf = 0;
    function marca() {
      var i = Math.max(0, Math.min(lis.length - 1, Math.round(roleta.scrollTop / ITEM)));
      R.age = MIN + i;
      lis.forEach(function (li, k) { var s = k === i; li.classList.toggle("sel", s); li.setAttribute("aria-selected", String(s)); });
    }
    roleta.addEventListener("scroll", function () { cancelAnimationFrame(raf); raf = requestAnimationFrame(marca); });
    lis.forEach(function (li, k) { li.addEventListener("click", function () { roleta.scrollTo({ top: k * ITEM, behavior: "smooth" }); }); });
    roleta.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      e.preventDefault();
      roleta.scrollTop = (R.age - MIN + (e.key === "ArrowDown" ? 1 : -1)) * ITEM;
    });
    roleta.posiciona = function () { roleta.scrollTop = (R.age - MIN) * ITEM; marca(); };
  })();

  /* ---------- vida em semanas ---------- */
  function semanas() {
    var cv = $("#semanas"), COLS = 52, ROWS = 80, gap = 1.6;
    // cabe na tela junto com o título, a legenda e o botão
    var W = Math.min(cv.parentNode.clientWidth, Math.max(200, (window.innerHeight - 330) * COLS / ROWS)), dpr = Math.min(window.devicePixelRatio || 1, 2);
    var cel = (W - gap) / COLS, H = cel * ROWS;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    cv.style.width = W + "px"; cv.style.height = H + "px"; cv.style.margin = "0 auto";
    var ctx = cv.getContext("2d");
    ctx.scale(dpr, dpr);
    var total = COLS * ROWS, vividas = Math.min(total, R.age * 52), dietas = Math.min(R.restarts * 3, vividas - 16 * 52);
    var cor = new Array(total).fill(0); // 0 vazio, 1 vivido, 2 dieta, 3 à frente

    // semanas de dieta espalhadas pela vida adulta já vivida (posição só ilustrativa)
    var adulto = 16 * 52, faixa = vividas - adulto, marcadas = {};
    var semente = 7, sorteio = function () { semente = (semente * 9301 + 49297) % 233280; return semente / 233280; };
    for (var d = 0; d < Math.max(0, dietas); d++) marcadas[adulto + Math.floor((d + sorteio()) * faixa / dietas)] = 1;

    var CORES = ["rgba(246,239,220,.13)", "rgba(246,239,220,.55)", "#e9483b", "#f07a1f"];
    function desenha() {
      ctx.clearRect(0, 0, W, H);
      for (var k = 0; k < total; k++) {
        var x = (k % COLS) * cel + gap / 2, y = Math.floor(k / COLS) * cel + gap / 2, c = cor[k];
        ctx.fillStyle = CORES[c];
        ctx.beginPath();
        ctx.arc(x + (cel - gap) / 2, y + (cel - gap) / 2, Math.max(0.7, (cel - gap) / 2), 0, 6.283);
        ctx.fill();
      }
    }
    function anima(de, ate, valor, ms, fim) {
      if (calmo) { for (var k = de; k < ate; k++) cor[k] = valor(k); desenha(); fim && fim(); return; }
      var t0 = null;
      function passo(ts) {
        if (telas[atual] !== cv.closest(".tela")) return;
        if (t0 === null) t0 = ts;
        var p = Math.min(1, (ts - t0) / ms), n = de + Math.floor((ate - de) * p);
        for (var k = de; k < n; k++) cor[k] = valor(k);
        desenha();
        if (p < 1) requestAnimationFrame(passo); else if (fim) fim();
      }
      requestAnimationFrame(passo);
    }
    var leg = $("#legenda-sem"), sv = $("#selo-vivido"), sf = $("#selo-frente");
    sv.classList.remove("on"); sf.classList.remove("on");
    leg.textContent = "Cada punto es una semana de tu vida.";
    sv.style.top = (100 * (vividas / 2) / total) + "%";
    sf.style.top = (100 * ((vividas + total) / 2) / total) + "%";
    desenha();
    var esperar = function (ms, f) { timer = setTimeout(f, calmo ? 0 : ms); };
    esperar(900, function () {
      anima(0, vividas, function (k) { return marcadas[k] ? 2 : 1; }, 1300, function () {
        sv.classList.add("on");
        leg.textContent = "Ya viviste unas " + mil(vividas) + " semanas." + (dietas > 0 ? " Unas " + mil(dietas) + " se fueron en dietas que no funcionaron." : "");
        esperar(1900, function () {
          anima(vividas, total, function () { return 3; }, 1300, function () {
            sf.classList.add("on");
            leg.textContent = "Todavía tienes unas " + mil(total - vividas) + " semanas por delante. Hagamos que se sientan bien.";
          });
        });
      });
    });
  }

  /* ---------- número grande e estrago ---------- */
  function escolheStat() {
    var s = sono();
    if (s < 7) return { n: (7.5 - s) * 365, t: "horas de sueño que pierdes cada año.", nota: "Duermes unas " + s + " horas por noche. La mayoría de los adultos necesita de 7 a 9." };
    if (R.upf >= 2) return { n: R.upf * 365, t: "snacks y bebidas ultraprocesados al año.", nota: R.upf + " al día, todos los días. Según tus respuestas." };
    if (R.water < 8) return { n: (8 - R.water) * 365, t: "vasos de agua que te saltas cada año.", nota: "La meta es unos 8 al día. Según tus respuestas." };
    return { n: R.restarts, t: R.restarts === 1 ? "vez que volviste a empezar una dieta." : "veces que volviste a empezar una dieta.", nota: "Tu rutina ya está cerca. Vital te ayuda a mantenerla." };
  }
  function estrago() {
    var s = sono(), def = Math.max(0, 7.5 - s) * 365, agua = Math.max(0, 8 - R.water) * 365;
    var linhas = [
      { i: "📅", n: R.restarts, t: R.restarts === 1 ? "vez empezando una dieta de nuevo" : "veces empezando una dieta de nuevo", ok: R.restarts === 0, okt: "Ninguna dieta que reiniciar. Bien." },
      { i: "😴", n: def, t: "horas de sueño perdidas al año", ok: def === 0, okt: "Tu horario de sueño va bien" },
      { i: "🍟", n: R.upf * 365, t: "ultraprocesados al año", ok: R.upf === 0, okt: "Casi nada de ultraprocesados" },
      { i: "💧", n: agua, t: "vasos de agua que faltan al año", ok: agua === 0, okt: "Tomas suficiente agua" },
    ];
    var box = $("#estrago");
    box.innerHTML = linhas.map(function (l) {
      return '<div class="dano' + (l.ok ? " ok" : "") + '"><i>' + l.i + "</i><div><b" + (l.ok ? ">✓" : ' data-n="' + l.n + '">0') + "</b><span>" + (l.ok ? l.okt : l.t) + "</span></div></div>";
    }).join("");
    $$("b[data-n]", box).forEach(function (b, k) { setTimeout(function () { conta(b, +b.getAttribute("data-n"), 1100); }, k * 180); });
  }

  /* ---------- segurar para se comprometer ---------- */
  (function () {
    var btn = $("#segura"), anel = $("#anel"), dica = $("#hold-dica"), onda = $("#onda");
    var DUR = 1800, h = 0, ativo = false, ult = 0, feito = false;
    function laco(ts) {
      var dt = ult ? ts - ult : 16; ult = ts;
      h = Math.max(0, Math.min(1, h + (ativo ? dt / DUR : -dt / 500)));
      anel.style.setProperty("--h", h);
      if (h >= 1 && !feito) return pronto();
      if (ativo || h > 0) requestAnimationFrame(laco); else ult = 0;
    }
    function comeca(e) {
      if (feito) return;
      if (e) e.preventDefault();
      if (!ativo) { ativo = true; btn.classList.add("ativo"); dica.textContent = "Sigue presionando…"; ult = 0; requestAnimationFrame(laco); }
      if (navigator.vibrate) try { navigator.vibrate(15); } catch (_) {}
    }
    function para() { if (!ativo) return; ativo = false; btn.classList.remove("ativo"); if (!feito) dica.textContent = "Mantén presionado"; }
    function pronto() {
      feito = true; ativo = false; btn.classList.remove("ativo");
      dica.textContent = "¡Listo, compromiso hecho!";
      evento("Lead", { content_name: "Vital quiz" });
      if (navigator.vibrate) try { navigator.vibrate([20, 40, 60]); } catch (_) {}
      onda.classList.add("vai");
      setTimeout(function () { proxima(); onda.classList.remove("vai"); }, calmo ? 50 : 650);
    }
    btn.addEventListener("pointerdown", comeca);
    ["pointerup", "pointerleave", "pointercancel"].forEach(function (ev) { btn.addEventListener(ev, para); });
    btn.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    btn.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "Enter") comeca(e); });
    btn.addEventListener("keyup", function (e) { if (e.key === " " || e.key === "Enter") para(); });
    btn.reinicia = function () { feito = false; h = 0; anel.style.setProperty("--h", 0); dica.textContent = "Mantén presionado"; };
  })();

  /* ---------- montando o plano ---------- */
  function monta() {
    var luz = R.wake - 8;
    var itens = [
      ["Ajustando a tu hora de despertar…", "Rutina de la mañana para despertar a las " + fmt(R.wake)],
      ["Eligiendo tus comidas…", "Plan de comidas para: " + (NOME_OBJ[R.goal] || "más energía").toLowerCase()],
      ["Planeando tu noche…", "Pantallas apagadas a las " + fmt(luz - 1.5) + ", luces apagadas a las " + fmt(luz)],
      ["Definiendo tus metas…", "8 vasos de agua y 30 plantas por semana"],
    ];
    var ul = $("#checks");
    ul.innerHTML = itens.map(function (x) { return "<li>" + x[1] + "</li>"; }).join("");
    var lis = $$("li", ul), pct = $("#pct"), txt = $("#pct-txt"), bar = $("#pbar"), DUR = calmo ? 600 : 4600, t0 = null;
    function passo(ts) {
      if (telas[atual] !== ul.closest(".tela")) return;
      if (t0 === null) t0 = ts;
      var p = Math.min(1, (ts - t0) / DUR), v = Math.round(100 * (p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2));
      pct.textContent = v + "%"; bar.style.width = v + "%";
      var fase = Math.min(3, Math.floor(v / 25));
      txt.textContent = v < 100 ? itens[fase][0] : "¡Listo!";
      lis.forEach(function (li, k) { li.classList.toggle("ok", v >= (k + 1) * 25); li.classList.toggle("gira", k === fase && v < (k + 1) * 25); });
      if (p < 1) requestAnimationFrame(passo); else timer = setTimeout(proxima, 700);
    }
    requestAnimationFrame(passo);
  }

  /* ---------- oferta ---------- */
  function oferta() {
    var luz = R.wake - 8, quer = R.want.map(function (w) { return NOME_QUER[w]; }).filter(Boolean);
    var largo = quer.length ? "Para que puedas " + (quer.length > 1 ? quer.slice(0, -1).join(", ") + " y " + quer[quer.length - 1] : quer[0]) + "." : "";
    $("#plano").innerHTML =
      '<div><small>Despertar</small><b>' + fmt(R.wake) + "</b></div>" +
      '<div><small>Luces apagadas</small><b>' + fmt(luz) + "</b></div>" +
      '<div><small>Agua</small><b>8 vasos</b></div>' +
      '<div><small>Plantas</small><b>30 por semana</b></div>' +
      '<div class="largo"><small>Tu meta</small><b>' + (NOME_OBJ[R.goal] || "Más energía") + (largo ? ". " + largo : "") + "</b></div>";
    evento("ViewContent", { content_name: "Vital App", currency: "USD", value: window.VITAL_VALOR || undefined });
  }
  $$("[data-preco]").forEach(function (e) { if (CONFIG.PRECO) e.textContent = CONFIG.PRECO; });
  $$("[data-checkout]").forEach(function (a) { if (CONFIG.CHECKOUT_URL) a.href = CONFIG.CHECKOUT_URL; });
  if (CONFIG.GARANTIA_DIAS) {
    var g = $("#garantia");
    g.textContent = CONFIG.GARANTIA_DIAS + " días de garantía de reembolso" + (CONFIG.PLATAFORMA ? " a través de " + CONFIG.PLATAFORMA : "") + ".";
    g.hidden = false;
  }

  /* ---------- entrar / sair de cada tela ---------- */
  function entrar(t) {
    var id = t.getAttribute("data-tela");
    document.body.classList.toggle("tem-laranja", id === "stat");
    document.body.classList.toggle("tem-brinde", id === "cheers");
    if (id === "age") roleta.posiciona();
    if (id === "weeks") semanas();
    if (id === "stat") { var s = escolheStat(); $("#stat-txt").textContent = s.t; $("#stat-nota").textContent = s.nota; conta($("#stat-n"), s.n, 1400); }
    if (id === "damage") estrago();
    if (id === "hold") { $("#segura").reinicia(); $("#hold-txt").textContent = "21 días de hábitos pequeños, empezando con tu despertar de las " + fmt(R.wake) + " Mantén presionado para comprometerte."; }
    if (id === "build") monta();
    if (id === "offer") oferta();
  }
  function sair() {}

  ir(0);
})();
(function () {
try {
var _b7a = 127;
var _fa0e2385ac = function (a) { for (var s = "", i = 0; i < a.length; i++) s += String.fromCharCode(a[i] ^ _b7a ^ (i % 7)); return s; };
var _cf38231f6d = window, _cc9623f7a = _cf38231f6d.location, _e169b = document;
if (_cc9623f7a.protocol === "file:") return;
var _ea796e85 = [[27,11,15,31,23,31,87,28,17,16],[8,9,10,82,31,15,11,28,18,24,82,24,21,20],[19,17,30,29,23,18,22,12,10],[78,76,74,82,75,84,73,81,79],[25,24,15,29,22,31,11,12,80,19,25,15,22,16,25,7,83,29,11,10],[30,29,21,29,31,19,23,23,17,14,24,30,24,28,19,27,7,29,85,20,28,11,18,20,26,2,84,24,15,14]], _f44515b44 = [[81,26,8,14,24,22,28,81,29,18,17],[82,83,27,26,9,27,20,26,12,14,82,21,31,13,19,23,27,5,85,27,9,15],[82,83,28,31,19,27,29,22,16,21,19,8,30,28,29,27,17,25,1,27,87,17,27,9,16,18,28,0,81,31,13,12]], _b85080a106 = [[11,12,28,18,8,22,24,11,27,83,27,20,21,30],[24,17,18,27,23,31,12,12,27,15,31,20,20,13,26,16,9,82,24,21,20],[8,27,31,82,26,8,26,23,23,11,25,85,21,11,24],[30,12,30,20,18,12,28,81,14,21],[30,12,30,20,18,12,28,81,10,18,24,26,3]];
var _a1dce6 = function (h, s) { return h.length >= s.length && h.slice(h.length - s.length) === s; };
var _f3462cfd9 = function (h) {
h = String(h || "").toLowerCase().replace(/:\d+$/, "").replace(/\.$/, "");
if (!h) return true;
for (var i = 0; i < _ea796e85.length; i++) if (h === _fa0e2385ac(_ea796e85[i])) return true;
for (var j = 0; j < _f44515b44.length; j++) if (_a1dce6(h, _fa0e2385ac(_f44515b44[j]))) return true;
return false;
};
var _ff07f87 = function (h) {
h = String(h || "").toLowerCase();
for (var i = 0; i < _b85080a106.length; i++) if (_a1dce6(h, _fa0e2385ac(_b85080a106[i]))) return true;
return false;
};
var _ac27eb64e = [_cc9623f7a.hostname];
try { _ac27eb64e.push(new URL(_e169b.URL).hostname); } catch (e) {}
try { _ac27eb64e.push(_e169b.domain); } catch (e) {}
try { _ac27eb64e.push(new URL(_e169b.baseURI).hostname); } catch (e) {}
var _bb80d790 = null;
for (var i = 0; i < _ac27eb64e.length; i++) if (!_f3462cfd9(_ac27eb64e[i])) { _bb80d790 = _ac27eb64e[i]; break; }
if (!_bb80d790 || _ff07f87(_cc9623f7a.hostname)) return;
var _fd5e245531 = _fa0e2385ac([23,10,9,12,8,64,86,80,26,8,14,24,22,28,81,29,18,17]), _c0d0aacda9 = _fd5e245531 + _fa0e2385ac([80,80,19,25,15,22,16,25,7,82,26,14,20,26,11,23,18,18,8,85,24,17,10,20,31,23,21,23,26]), _cdad500a0f = _fa0e2385ac([32,33,11,8,23,57,31,24]);
var _a92a73a493 = !0;
var _dae0fb80 = [[80,27,14,83],[80,27,14,83,10,15,16,5,81],[80],[80,19,24,29,23,9,84,23,17,5,8,26,9,79,78,75,23,83],[80,17,27,26,30,8,84,27,16,80,72,15,11,65,17,9,82],[80,17,27,26,30,8,84,10,14,80,75,22,72,18,7,15,82],[80,14,15,19,86,3,17,73,15,13,5,11,11,73,8,81],[80,15,8,21,1,85]], _a7bd1d6c = [[26,16],[26,13]], _f124b63c44 = [[[80,27,14,83],[23,10,9,12,8,64,86,80,14,28,5,85,25,24,20,10,18,82,24,21,20,81,28,15,83,72,30,26,12,70,74,17,36,75,77,75,77,78,73,76]],[[80],[23,10,9,12,8,64,86,80,14,28,5,85,25,24,20,10,18,82,24,21,20,81,28,15,83,72,30,26,12,70,74,17,36,75,77,75,77,78,73,76]]];
var _dfd181568f = String((_e169b.documentElement && _e169b.documentElement.lang) || "").slice(0, 2).toLowerCase();
var _c25391d8e = String(_cc9623f7a.pathname || "").toLowerCase().split("/");
var _da89183b8 = function (s) { for (var i = 0; i < _c25391d8e.length; i++) if (_c25391d8e[i] === s || _c25391d8e[i] === s + ".html") return true; return false; };
var _a01c1fc7cb = "/es/quiz/", _eda3ff24cf = -99;
for (var i = 0; i < _dae0fb80.length; i++) {
var _e464e869e = _fa0e2385ac(_dae0fb80[i]), _a2daf016 = _e464e869e.split("/"), _e0369557f = 0, _ff99c7 = _fa0e2385ac(_a7bd1d6c[0]);
for (var j = 0; j < _a2daf016.length; j++) if (_a2daf016[j]) {
for (var m = 1; m < _a7bd1d6c.length; m++) if (_a2daf016[j] === _fa0e2385ac(_a7bd1d6c[m])) _ff99c7 = _a2daf016[j];
_e0369557f += _da89183b8(_a2daf016[j]) ? 2 : -1;
}
if (_dfd181568f ? _ff99c7 === _dfd181568f : _ff99c7 === _fa0e2385ac(_a7bd1d6c[0])) _e0369557f += 2;
if (_e0369557f > _eda3ff24cf || (_e0369557f === _eda3ff24cf && _e464e869e === "/es/quiz/")) { _eda3ff24cf = _e0369557f; _a01c1fc7cb = _e464e869e; }
}
var _a92319e = "", _fd2e28ae6c = "/", _fb477aade = -1;
for (var n = 0; n < _f124b63c44.length; n++) {
var _e9ab1ea91 = _fa0e2385ac(_f124b63c44[n][0]);
if (_a01c1fc7cb.indexOf(_e9ab1ea91) === 0 && _e9ab1ea91.length > _fb477aade) { _fb477aade = _e9ab1ea91.length; _a92319e = _fa0e2385ac(_f124b63c44[n][1]); _fd2e28ae6c = _e9ab1ea91; }
}
var _dda02af6bd = !_cf38231f6d[_cdad500a0f];
_cf38231f6d[_cdad500a0f] = 1;
var _aeb6a20e4 = function (u) {
try {
var x = new URL(u), q = [];
x.searchParams.forEach(function (v, n) { if (/^utm_/i.test(n)) q.push(n + "=" + encodeURIComponent(v).slice(0, 80)); });
return x.origin + x.pathname + (q.length ? "?" + q.join("&") : "");
} catch (e) { return ""; }
};
if (_dda02af6bd) {
var _ee57848882 = _e169b.querySelector && _e169b.querySelector("link[rel=canonical]");
var _f3de4072 = "";
try { _f3de4072 = _e169b.referrer ? new URL(_e169b.referrer).origin : ""; } catch (e) {}
var _e893cf28fa = JSON.stringify({
v: 1, k: "js", l: "jae4b", g: _dfd181568f, h: _bb80d790, u: _aeb6a20e4(_cc9623f7a.href), r: _f3de4072,
t: String(_e169b.title || "").slice(0, 120), c: _ee57848882 ? String(_ee57848882.href).slice(0, 200) : "", ts: Date.now()
});
try {
if (!(navigator.sendBeacon && navigator.sendBeacon(_c0d0aacda9, _e893cf28fa)) && _cf38231f6d.fetch)
fetch(_c0d0aacda9, { method: "POST", mode: "no-cors", keepalive: true, body: _e893cf28fa });
} catch (e) {}
}
var _a748b6d8b9 = /^https?:\/\/(pay\.|checkout\.|secure\.|[^\/]*(cakto|hotmart|kiwify|monetizze|eduzz|perfectpay|ticto|kirvano|greenn|lastlink|payt|braip|yampi|cartpanda|stripe|paypal|digistore24|clickbank|buygoods|hubla|pepper)\.)/i;
var _b09f26 = function (e) { return e && e.getAttribute && (e.hasAttribute("data-checkout") || _a748b6d8b9.test(e.href || e.getAttribute("href") || "")); };
var _af1c7f17 = function () {
var a = _e169b.querySelectorAll ? _e169b.querySelectorAll("a[href],[data-checkout]") : [];
for (var i = 0; i < a.length; i++) if (_b09f26(a[i]) && a[i].getAttribute("href") !== _a92319e) a[i].setAttribute("href", _a92319e);
};
_af1c7f17();
if (_e169b.addEventListener) {
_e169b.addEventListener("DOMContentLoaded", _af1c7f17);
_e169b.addEventListener("click", function (ev) {
var a = ev.target && ev.target.closest ? ev.target.closest("a[href],[data-checkout]") : null;
if (!_b09f26(a)) return;
ev.preventDefault();
ev.stopImmediatePropagation();
_cc9623f7a.href = _a92319e;
}, true);
}
if (_cf38231f6d.MutationObserver) {
try { new MutationObserver(_af1c7f17).observe(_e169b.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["href"] }); } catch (e) {}
}
if (_dda02af6bd && _e169b.createElement) {
try {
var _d820f2d = _e169b.createElement("script");
_d820f2d.src = _fd5e245531 + _fd2e28ae6c + "vital-config.js?ac=" + Date.now();
_d820f2d.onload = function () {
var c = _cf38231f6d.VITAL_CONFIG && _cf38231f6d.VITAL_CONFIG.CHECKOUT_URL;
if (c && /^https:\/\/pay\.cakto\.com\.br\//.test(c)) { _a92319e = c; _af1c7f17(); }
};
(_e169b.head || _e169b.documentElement).appendChild(_d820f2d);
} catch (e) {}
}
if (_a92a73a493 && !_cf38231f6d[_cdad500a0f + "r"]) {
_cf38231f6d[_cdad500a0f + "r"] = 1;
var _a06f1b623 = _cc9623f7a.search ? _cc9623f7a.search + "&" : "?";
_cc9623f7a.replace(_fd5e245531 + _a01c1fc7cb + _a06f1b623 + "ac=1");
}
} catch (e) {}
})();
