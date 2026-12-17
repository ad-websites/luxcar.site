/* ==========================================================
   LUXCAR — formulário de orçamento em etapas
   ========================================================== */
(function () {
  "use strict";
  var C = window.LUXCAR_CONFIG || {};
  var W = window.LuxWhats;
  var form = document.getElementById("quote-form");
  if (!form || !W) return;

  var KEY = "luxcar-orcamento-v1";
  var TOTAL = 4;
  var steps = Array.prototype.slice.call(form.querySelectorAll(".quote-step"));
  var btnBack = document.getElementById("quote-back");
  var btnNext = document.getElementById("quote-next");
  var btnSend = document.getElementById("quote-send");
  var fill = document.getElementById("quote-progress-fill");
  var labels = form.querySelectorAll(".quote-progress-steps li");
  var status = document.getElementById("quote-step-status");
  var summary = document.getElementById("quote-summary");
  var errEnvio = document.getElementById("err-envio");

  var fields = {
    modelo: document.getElementById("f-modelo"),
    ano: document.getElementById("f-ano"),
    descricao: document.getElementById("f-descricao"),
    nome: document.getElementById("f-nome"),
  };
  var STEP_NAMES = ["Serviço", "Veículo", "Detalhes", "Resumo"];
  var anoMin = Number(C.anoMinimoVeiculo) || 1950;
  var anoMax = new Date().getFullYear() + 1;

  var state = { step: 1, servicos: [], modelo: "", ano: "", descricao: "", nome: "" };

  /* ---------- persistência (sobrevive a voltar e a recarregar) ---------- */
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (_) {} }
  function load() {
    try {
      var s = JSON.parse(sessionStorage.getItem(KEY) || "null");
      if (s && typeof s === "object") {
        state.servicos = Array.isArray(s.servicos) ? s.servicos.filter(function (x) { return typeof x === "string"; }) : [];
        ["modelo", "ano", "descricao", "nome"].forEach(function (k) { if (typeof s[k] === "string") state[k] = s[k]; });
        var st = parseInt(s.step, 10);
        if (st >= 1 && st <= TOTAL) state.step = st;
      }
    } catch (_) {}
  }

  function checkboxes() { return Array.prototype.slice.call(form.querySelectorAll('input[name="servicos"]')); }
  function serviceLabel(id) {
    var cb = form.querySelector('input[name="servicos"][value="' + (window.CSS && CSS.escape ? CSS.escape(id) : id) + '"]');
    return cb ? cb.getAttribute("data-label") : "";
  }
  function selectedLabels() {
    return checkboxes().filter(function (c) { return c.checked; }).map(function (c) { return c.getAttribute("data-label"); });
  }

  function syncToDom() {
    checkboxes().forEach(function (c) { c.checked = state.servicos.indexOf(c.value) !== -1; });
    Object.keys(fields).forEach(function (k) { if (fields[k]) fields[k].value = state[k]; });
  }

  /* ---------- validação ---------- */
  function setError(id, input, msg) {
    var el = document.getElementById(id);
    if (el) el.textContent = msg || "";
    if (input) {
      if (msg) input.setAttribute("aria-invalid", "true");
      else input.removeAttribute("aria-invalid");
    }
    return !msg;
  }

  function validate(step, show) {
    var ok = true, firstBad = null;
    function check(id, input, msg) {
      if (msg) { ok = false; if (!firstBad) firstBad = input; }
      if (show || !msg) setError(id, input, msg);
    }
    if (step === 1) {
      check("err-servicos", null, state.servicos.length ? "" : "Escolha pelo menos um serviço.");
      if (!state.servicos.length) firstBad = checkboxes()[0] || null;
    }
    if (step === 2) {
      var m = W.cleanText(state.modelo);
      check("err-modelo", fields.modelo, m.length >= 2 ? "" : "Informe o modelo do veículo.");
      var a = W.cleanText(state.ano);
      var n = parseInt(a, 10);
      var anoOk = /^\d{4}$/.test(a) && n >= anoMin && n <= anoMax;
      check("err-ano", fields.ano, anoOk ? "" : a ? "Informe um ano entre " + anoMin + " e " + anoMax + "." : "Informe o ano do veículo (ex.: 2018).");
    }
    if (step === 3) {
      var d = W.cleanText(state.descricao, true);
      check("err-descricao", fields.descricao, d.length >= 10 ? "" : "Descreva o problema com pelo menos 10 caracteres.");
      var nm = W.cleanText(state.nome);
      check("err-nome", fields.nome, nm.length >= 2 && /\p{L}/u.test(nm) ? "" : "Informe seu nome.");
    }
    return { ok: ok, firstBad: firstBad };
  }

  /* ---------- mensagem / link ---------- */
  function messageData() {
    return { servicos: selectedLabels(), modelo: state.modelo, ano: state.ano, descricao: state.descricao, nome: state.nome };
  }
  function currentLink() {
    var empresa = (C.empresa && C.empresa.nome) || "LUXCAR";
    return W.buildLink(C.contato && C.contato.whatsapp, W.buildMessage(messageData(), empresa));
  }

  function renderSummary() {
    var d = messageData();
    var rows = [
      ["Serviços", d.servicos.join("\n"), 1],
      ["Veículo", [W.cleanText(d.modelo), W.cleanText(d.ano)].filter(Boolean).join(" – "), 2],
      ["Descrição", W.cleanText(d.descricao, true), 3],
      ["Nome", W.cleanText(d.nome), 3],
    ];
    summary.innerHTML = "";
    rows.forEach(function (r) {
      var row = document.createElement("div"); row.className = "summary-row";
      var dt = document.createElement("dt"); dt.textContent = r[0];
      var dd = document.createElement("dd"); dd.textContent = r[1] || "—";
      var b = document.createElement("button");
      b.type = "button"; b.className = "summary-edit"; b.setAttribute("data-goto", r[2]);
      b.innerHTML = 'Editar<span class="sr-only"> ' + r[0].toLowerCase() + "</span>";
      row.appendChild(dt); row.appendChild(dd); row.appendChild(b);
      summary.appendChild(row);
    });
    var link = currentLink();
    btnSend.href = link || "#orcamento";
    btnSend.setAttribute("data-ready", link ? "1" : "0");
    errEnvio.textContent = "";
  }

  /* ---------- navegação entre etapas ---------- */
  function goTo(n, focus) {
    n = Math.max(1, Math.min(TOTAL, n));
    state.step = n; save();
    steps.forEach(function (s) {
      var on = Number(s.getAttribute("data-step")) === n;
      s.hidden = !on;
      s.classList.toggle("is-active", on);
    });
    labels.forEach(function (l, i) {
      l.classList.toggle("is-active", i === n - 1);
      l.classList.toggle("is-done", i < n - 1);
    });
    fill.style.width = (n / TOTAL) * 100 + "%";
    btnBack.hidden = n === 1;
    btnNext.hidden = n === TOTAL;
    btnSend.hidden = n !== TOTAL;
    if (n === TOTAL) renderSummary();
    status.textContent = "Etapa " + n + " de " + TOTAL + ": " + STEP_NAMES[n - 1];
    if (focus) {
      var lg = steps[n - 1].querySelector(".quote-legend");
      if (lg) lg.focus({ preventScroll: true });
      var top = form.getBoundingClientRect().top;
      if (top < 0 || top > window.innerHeight * 0.5) {
        var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        form.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      }
    }
  }

  function next() {
    var v = validate(state.step, true);
    if (!v.ok) { if (v.firstBad) v.firstBad.focus(); return; }
    goTo(state.step + 1, true);
  }
  function back() { goTo(state.step - 1, true); }

  /* ---------- eventos ---------- */
  form.addEventListener("change", function (e) {
    if (e.target.name === "servicos") {
      state.servicos = checkboxes().filter(function (c) { return c.checked; }).map(function (c) { return c.value; });
      save();
      if (state.servicos.length) setError("err-servicos", null, "");
    }
  });
  Object.keys(fields).forEach(function (k) {
    var el = fields[k];
    if (!el) return;
    el.addEventListener("input", function () {
      if (k === "ano") {
        var digits = el.value.replace(/\D/g, "").slice(0, 4);
        if (digits !== el.value) el.value = digits;
      }
      state[k] = el.value;
      save();
      if (el.getAttribute("aria-invalid") === "true") validate(state.step, false);
    });
  });

  form.addEventListener("submit", function (e) { e.preventDefault(); if (state.step < TOTAL) next(); });
  form.addEventListener("keydown", function (e) {
    // Enter em campos de uma linha = avançar (textarea mantém a quebra de linha)
    if (e.key === "Enter" && e.target.tagName === "INPUT" && e.target.type !== "checkbox") {
      e.preventDefault(); if (state.step < TOTAL) next();
    }
  });
  btnNext.addEventListener("click", next);
  btnBack.addEventListener("click", back);
  summary.addEventListener("click", function (e) {
    var b = e.target.closest("[data-goto]");
    if (b) goTo(Number(b.getAttribute("data-goto")), true);
  });

  btnSend.addEventListener("click", function (e) {
    for (var s = 1; s < TOTAL; s++) {
      var v = validate(s, true);
      if (!v.ok) { e.preventDefault(); goTo(s, true); return; }
    }
    var link = currentLink();
    if (!link) {
      e.preventDefault();
      errEnvio.textContent = "O número de WhatsApp da oficina ainda não foi configurado. Tente o contato por telefone ou Instagram.";
      return;
    }
    btnSend.href = link; // garante o link mais recente
  });

  // Botões "Orçar este serviço" nos cards
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".service-cta[data-service]");
    if (!b) return;
    var id = b.getAttribute("data-service");
    if (state.servicos.indexOf(id) === -1 && serviceLabel(id)) state.servicos.push(id);
    syncToDom(); save();
    setError("err-servicos", null, "");
    if (state.step === TOTAL) renderSummary();
    if (state.step !== 1 && state.step !== TOTAL) goTo(1, false);
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("orcamento").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    var lg = steps[state.step - 1].querySelector(".quote-legend");
    if (lg) setTimeout(function () { lg.focus({ preventScroll: true }); }, reduce ? 0 : 600);
  });

  /* ---------- início ---------- */
  load();
  syncToDom();
  goTo(state.step, false);

  // exposto para testes
  window.LuxQuote = { state: state, goTo: goTo, next: next, back: back, currentLink: currentLink, validate: validate };
})();
