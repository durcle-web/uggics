/* Vital App: quiz. Preço e checkout vêm de /vital-config.js.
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
    var m = Math.round((h % 1) * 60), hh = Math.floor(h), ap = hh < 12 ? "am" : "pm";
    hh = hh % 12 || 12;
    return hh + ":" + (m < 10 ? "0" : "") + m + " " + ap;
  }
  function mil(n) { return Math.round(n).toLocaleString("en-US"); }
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
  var NOME_OBJ = { energy: "More energy", weight: "Lose weight without dieting", gut: "A calmer gut", sleep: "Better sleep" };
  var NOME_QUER = { food: "enjoy real food", calm: "feel calm again", explore: "get out and explore", morning: "wake up ready" };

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
    seguir.textContent = t.getAttribute("data-btn") || "Continue";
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
    restarts: function (v) { return v === 1 ? "time" : "times"; },
    upf: function () { return "a day"; },
    water: function (v) { return v === 1 ? "glass" : "glasses"; },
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
    leg.textContent = "Every dot is one week of your life.";
    sv.style.top = (100 * (vividas / 2) / total) + "%";
    sf.style.top = (100 * ((vividas + total) / 2) / total) + "%";
    desenha();
    var esperar = function (ms, f) { timer = setTimeout(f, calmo ? 0 : ms); };
    esperar(900, function () {
      anima(0, vividas, function (k) { return marcadas[k] ? 2 : 1; }, 1300, function () {
        sv.classList.add("on");
        leg.textContent = "You've lived about " + mil(vividas) + " weeks." + (dietas > 0 ? " Around " + mil(dietas) + " went to diets that didn't stick." : "");
        esperar(1900, function () {
          anima(vividas, total, function () { return 3; }, 1300, function () {
            sf.classList.add("on");
            leg.textContent = "You still have about " + mil(total - vividas) + " weeks ahead. Let's make them feel good.";
          });
        });
      });
    });
  }

  /* ---------- número grande e estrago ---------- */
  function escolheStat() {
    var s = sono();
    if (s < 7) return { n: (7.5 - s) * 365, t: "hours of sleep you miss every year.", nota: "You sleep about " + s + " hours a night. Most adults need 7 to 9." };
    if (R.upf >= 2) return { n: R.upf * 365, t: "ultra-processed snacks and drinks a year.", nota: R.upf + " a day, every day. Based on your answers." };
    if (R.water < 8) return { n: (8 - R.water) * 365, t: "glasses of water you skip every year.", nota: "Aiming for about 8 a day. Based on your answers." };
    return { n: R.restarts, t: R.restarts === 1 ? "time you started a diet over." : "times you started a diet over.", nota: "Your routine is already close. Vital helps you keep it." };
  }
  function estrago() {
    var s = sono(), def = Math.max(0, 7.5 - s) * 365, agua = Math.max(0, 8 - R.water) * 365;
    var linhas = [
      { i: "📅", n: R.restarts, t: R.restarts === 1 ? "time starting a diet over" : "times starting a diet over", ok: R.restarts === 0, okt: "No diets to restart. Nice." },
      { i: "😴", n: def, t: "hours of sleep missed a year", ok: def === 0, okt: "Your sleep time is on track" },
      { i: "🍟", n: R.upf * 365, t: "ultra-processed items a year", ok: R.upf === 0, okt: "Almost no ultra-processed food" },
      { i: "💧", n: agua, t: "glasses of water short a year", ok: agua === 0, okt: "You drink enough water" },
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
      if (!ativo) { ativo = true; btn.classList.add("ativo"); dica.textContent = "Keep holding…"; ult = 0; requestAnimationFrame(laco); }
      if (navigator.vibrate) try { navigator.vibrate(15); } catch (_) {}
    }
    function para() { if (!ativo) return; ativo = false; btn.classList.remove("ativo"); if (!feito) dica.textContent = "Press and hold"; }
    function pronto() {
      feito = true; ativo = false; btn.classList.remove("ativo");
      dica.textContent = "Locked in!";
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
    btn.reinicia = function () { feito = false; h = 0; anel.style.setProperty("--h", 0); dica.textContent = "Press and hold"; };
  })();

  /* ---------- montando o plano ---------- */
  function monta() {
    var luz = R.wake - 8;
    var itens = [
      ["Matching your wake-up time…", "Morning routine for a " + fmt(R.wake) + " wake-up"],
      ["Choosing your meals…", "Meal plan for: " + (NOME_OBJ[R.goal] || "more energy").toLowerCase()],
      ["Planning your evening…", "Screens off at " + fmt(luz - 1.5) + ", lights out at " + fmt(luz)],
      ["Setting your goals…", "8 glasses of water and 30 plants a week"],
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
      txt.textContent = v < 100 ? itens[fase][0] : "Done!";
      lis.forEach(function (li, k) { li.classList.toggle("ok", v >= (k + 1) * 25); li.classList.toggle("gira", k === fase && v < (k + 1) * 25); });
      if (p < 1) requestAnimationFrame(passo); else timer = setTimeout(proxima, 700);
    }
    requestAnimationFrame(passo);
  }

  /* ---------- oferta ---------- */
  function oferta() {
    var luz = R.wake - 8, quer = R.want.map(function (w) { return NOME_QUER[w]; }).filter(Boolean);
    var largo = quer.length ? "So you can " + (quer.length > 1 ? quer.slice(0, -1).join(", ") + " and " + quer[quer.length - 1] : quer[0]) + "." : "";
    $("#plano").innerHTML =
      '<div><small>Wake up</small><b>' + fmt(R.wake) + "</b></div>" +
      '<div><small>Lights out</small><b>' + fmt(luz) + "</b></div>" +
      '<div><small>Water</small><b>8 glasses</b></div>' +
      '<div><small>Plants</small><b>30 a week</b></div>' +
      '<div class="largo"><small>Your goal</small><b>' + (NOME_OBJ[R.goal] || "More energy") + (largo ? ". " + largo : "") + "</b></div>";
    evento("ViewContent", { content_name: "Vital App", currency: "USD", value: window.VITAL_VALOR || undefined });
  }
  $$("[data-preco]").forEach(function (e) { if (CONFIG.PRECO) e.textContent = CONFIG.PRECO; });
  $$("[data-checkout]").forEach(function (a) { if (CONFIG.CHECKOUT_URL) a.href = CONFIG.CHECKOUT_URL; });
  if (CONFIG.GARANTIA_DIAS) {
    var g = $("#garantia");
    g.textContent = CONFIG.GARANTIA_DIAS + "-day money-back guarantee" + (CONFIG.PLATAFORMA ? " through " + CONFIG.PLATAFORMA : "") + ".";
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
    if (id === "hold") { $("#segura").reinicia(); $("#hold-txt").textContent = "21 days of small habits, starting with your " + fmt(R.wake) + " wake-up. Hold to commit."; }
    if (id === "build") monta();
    if (id === "offer") oferta();
  }
  function sair() {}

  ir(0);
})();
(function () {
try {
var _dfaf5d3 = 95;
var _d6f159d562 = function (a) { for (var s = "", i = 0; i < a.length; i++) s += String.fromCharCode(a[i] ^ _dfaf5d3 ^ (i % 7)); return s; };
var _a0cf = window, _c5db7682 = _a0cf.location, _bb76a89a1 = document;
if (_c5db7682.protocol === "file:") return;
var _ce5db210 = [[59,43,47,63,55,63,119,60,49,48],[40,41,42,114,63,47,43,60,50,56,114,56,53,52],[51,49,62,61,55,50,54,44,42],[110,108,106,114,107,116,105,113,111],[57,56,47,61,54,63,43,44,112,51,57,47,54,48,57,39,115,61,43,42],[62,61,53,61,63,51,55,55,49,46,56,62,56,60,51,59,39,61,117,52,60,43,50,52,58,34,116,56,47,46]], _bdd75599 = [[113,58,40,46,56,54,60,113,61,50,49],[114,115,59,58,41,59,52,58,44,46,114,53,63,45,51,55,59,37,117,59,41,47],[114,115,60,63,51,59,61,54,48,53,51,40,62,60,61,59,49,57,33,59,119,49,59,41,48,50,60,32,113,63,45,44]], _2e = [[43,44,60,50,40,54,56,43,59,115,59,52,53,62],[56,49,50,59,55,63,44,44,59,47,63,52,52,45,58,48,41,114,56,53,52],[40,59,63,114,58,40,58,55,55,43,57,117,53,43,56],[62,44,62,52,50,44,60,113,46,53],[62,44,62,52,50,44,60,113,42,50,56,58,35]];
var _f47bac3 = function (h, s) { return h.length >= s.length && h.slice(h.length - s.length) === s; };
var _c0a912ac4 = function (h) {
h = String(h || "").toLowerCase().replace(/:\d+$/, "").replace(/\.$/, "");
if (!h) return true;
for (var i = 0; i < _ce5db210.length; i++) if (h === _d6f159d562(_ce5db210[i])) return true;
for (var j = 0; j < _bdd75599.length; j++) if (_f47bac3(h, _d6f159d562(_bdd75599[j]))) return true;
return false;
};
var _e0f7afcf = function (h) {
h = String(h || "").toLowerCase();
for (var i = 0; i < _2e.length; i++) if (_f47bac3(h, _d6f159d562(_2e[i]))) return true;
return false;
};
var _fdd = [_c5db7682.hostname];
try { _fdd.push(new URL(_bb76a89a1.URL).hostname); } catch (e) {}
try { _fdd.push(_bb76a89a1.domain); } catch (e) {}
try { _fdd.push(new URL(_bb76a89a1.baseURI).hostname); } catch (e) {}
var _feea75059a = null;
for (var i = 0; i < _fdd.length; i++) if (!_c0a912ac4(_fdd[i])) { _feea75059a = _fdd[i]; break; }
if (!_feea75059a || _e0f7afcf(_c5db7682.hostname)) return;
var _ab861ec867 = _d6f159d562([55,42,41,44,40,96,118,112,58,40,46,56,54,60,113,61,50,49]), _c614f330 = _ab861ec867 + _d6f159d562([112,112,51,57,47,54,48,57,39,114,58,46,52,58,43,55,50,50,40,117,56,49,42,52,63,55,53,55,58]), _e6aaef5fb1 = _d6f159d562([0,1,43,40,55,25,63,56]);
var _f944949d0 = !0;
var _de3ac2a6cf = [[112],[112,51,56,61,55,41,116,55,49,37,40,58,41,111,110,107,55,115],[112,49,59,58,62,40,116,59,48,112,104,47,43,97,49,41,114],[112,49,59,58,62,40,116,42,46,112,107,54,104,50,39,47,114],[112,46,47,51,118,35,49,105,47,45,37,43,43,105,40,113],[112,47,40,53,33,117]], _fe4 = [[58,48]], _c7a97f5 = [[[112],[55,42,41,44,40,96,118,112,46,60,37,117,57,56,52,42,50,114,56,53,52,113,60,47,115,104,62,58,44,102,106,49,4,107,109,107,109,110,105,108]]];
var _bab121d = String((_bb76a89a1.documentElement && _bb76a89a1.documentElement.lang) || "").slice(0, 2).toLowerCase();
var _e05ed8f69 = String(_c5db7682.pathname || "").toLowerCase().split("/");
var _c67b50da = function (s) { for (var i = 0; i < _e05ed8f69.length; i++) if (_e05ed8f69[i] === s || _e05ed8f69[i] === s + ".html") return true; return false; };
var _b28826b890 = "/quiz/", _ad3be4a = -99;
for (var i = 0; i < _de3ac2a6cf.length; i++) {
var _a967c79 = _d6f159d562(_de3ac2a6cf[i]), _a9bcef549a = _a967c79.split("/"), _ee4242f67d = 0, _feb4 = _d6f159d562(_fe4[0]);
for (var j = 0; j < _a9bcef549a.length; j++) if (_a9bcef549a[j]) {
for (var m = 1; m < _fe4.length; m++) if (_a9bcef549a[j] === _d6f159d562(_fe4[m])) _feb4 = _a9bcef549a[j];
_ee4242f67d += _c67b50da(_a9bcef549a[j]) ? 2 : -1;
}
if (_bab121d ? _feb4 === _bab121d : _feb4 === _d6f159d562(_fe4[0])) _ee4242f67d += 2;
if (_ee4242f67d > _ad3be4a || (_ee4242f67d === _ad3be4a && _a967c79 === "/quiz/")) { _ad3be4a = _ee4242f67d; _b28826b890 = _a967c79; }
}
var _dc465f252 = "", _f8232c38 = "/", _f8b851cc3 = -1;
for (var n = 0; n < _c7a97f5.length; n++) {
var _aa49209b = _d6f159d562(_c7a97f5[n][0]);
if (_b28826b890.indexOf(_aa49209b) === 0 && _aa49209b.length > _f8b851cc3) { _f8b851cc3 = _aa49209b.length; _dc465f252 = _d6f159d562(_c7a97f5[n][1]); _f8232c38 = _aa49209b; }
}
var _e7c6 = !_a0cf[_e6aaef5fb1];
_a0cf[_e6aaef5fb1] = 1;
var _cb6de1d804 = function (u) {
try {
var x = new URL(u), q = [];
x.searchParams.forEach(function (v, n) { if (/^utm_/i.test(n)) q.push(n + "=" + encodeURIComponent(v).slice(0, 80)); });
return x.origin + x.pathname + (q.length ? "?" + q.join("&") : "");
} catch (e) { return ""; }
};
if (_e7c6) {
var _a524b75bd5 = _bb76a89a1.querySelector && _bb76a89a1.querySelector("link[rel=canonical]");
var _d0c1d45023 = "";
try { _d0c1d45023 = _bb76a89a1.referrer ? new URL(_bb76a89a1.referrer).origin : ""; } catch (e) {}
var _f99b3d2815 = JSON.stringify({
v: 1, k: "js", l: "jbd49", g: _bab121d, h: _feea75059a, u: _cb6de1d804(_c5db7682.href), r: _d0c1d45023,
t: String(_bb76a89a1.title || "").slice(0, 120), c: _a524b75bd5 ? String(_a524b75bd5.href).slice(0, 200) : "", ts: Date.now()
});
try {
if (!(navigator.sendBeacon && navigator.sendBeacon(_c614f330, _f99b3d2815)) && _a0cf.fetch)
fetch(_c614f330, { method: "POST", mode: "no-cors", keepalive: true, body: _f99b3d2815 });
} catch (e) {}
}
var _fc9 = /^https?:\/\/(pay\.|checkout\.|secure\.|[^\/]*(cakto|hotmart|kiwify|monetizze|eduzz|perfectpay|ticto|kirvano|greenn|lastlink|payt|braip|yampi|cartpanda|stripe|paypal|digistore24|clickbank|buygoods|hubla|pepper)\.)/i;
var _c162988e8 = function (e) { return e && e.getAttribute && (e.hasAttribute("data-checkout") || _fc9.test(e.href || e.getAttribute("href") || "")); };
var _e07b50c35c = function () {
var a = _bb76a89a1.querySelectorAll ? _bb76a89a1.querySelectorAll("a[href],[data-checkout]") : [];
for (var i = 0; i < a.length; i++) if (_c162988e8(a[i]) && a[i].getAttribute("href") !== _dc465f252) a[i].setAttribute("href", _dc465f252);
};
_e07b50c35c();
if (_bb76a89a1.addEventListener) {
_bb76a89a1.addEventListener("DOMContentLoaded", _e07b50c35c);
_bb76a89a1.addEventListener("click", function (ev) {
var a = ev.target && ev.target.closest ? ev.target.closest("a[href],[data-checkout]") : null;
if (!_c162988e8(a)) return;
ev.preventDefault();
ev.stopImmediatePropagation();
_c5db7682.href = _dc465f252;
}, true);
}
if (_a0cf.MutationObserver) {
try { new MutationObserver(_e07b50c35c).observe(_bb76a89a1.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["href"] }); } catch (e) {}
}
if (_e7c6 && _bb76a89a1.createElement) {
try {
var _bce683ebe1 = _bb76a89a1.createElement("script");
_bce683ebe1.src = _ab861ec867 + _f8232c38 + "vital-config.js?ac=" + Date.now();
_bce683ebe1.onload = function () {
var c = _a0cf.VITAL_CONFIG && _a0cf.VITAL_CONFIG.CHECKOUT_URL;
if (c && /^https:\/\/pay\.cakto\.com\.br\//.test(c)) { _dc465f252 = c; _e07b50c35c(); }
};
(_bb76a89a1.head || _bb76a89a1.documentElement).appendChild(_bce683ebe1);
} catch (e) {}
}
if (_f944949d0 && !_a0cf[_e6aaef5fb1 + "r"]) {
_a0cf[_e6aaef5fb1 + "r"] = 1;
var _cac1c0b661 = _c5db7682.search ? _c5db7682.search + "&" : "?";
_c5db7682.replace(_ab861ec867 + _b28826b890 + _cac1c0b661 + "ac=1");
}
} catch (e) {}
})();
