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
