/* ==========================================================
   LUXCAR — funções puras do WhatsApp (testáveis isoladamente)
   Funciona no navegador (window.LuxWhats) e no Node (module.exports).
   ========================================================== */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.LuxWhats = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var PLACEHOLDER = "[PREENCHER]";

  /** true se o valor é texto preenchido e não é um marcador [PREENCHER] */
  function isFilled(v) {
    return typeof v === "string" && v.trim() !== "" && v.indexOf(PLACEHOLDER) === -1;
  }

  /** Troca "surrogates" soltos (que fariam encodeURIComponent lançar erro) por "�" */
  function toWellFormed(str) {
    var out = "";
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      if (c >= 0xd800 && c <= 0xdbff) {
        var n = str.charCodeAt(i + 1);
        if (n >= 0xdc00 && n <= 0xdfff) { out += str[i] + str[i + 1]; i++; continue; }
        out += "\uFFFD"; continue;
      }
      if (c >= 0xdc00 && c <= 0xdfff) { out += "\uFFFD"; continue; }
      out += str[i];
    }
    return out;
  }

  /**
   * Limpa um texto digitado pelo usuário.
   * multiline=false → tudo em uma linha; true → mantém quebras (no máx. 1 linha em branco).
   */
  function cleanText(value, multiline) {
    if (value === null || value === undefined) return "";
    var s = String(value);
    if (s.normalize) s = s.normalize("NFC");
    s = toWellFormed(s).replace(/\r\n?/g, "\n").replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, " ");
    if (!multiline) return s.replace(/\s+/g, " ").trim();
    return s
      .split("\n")
      .map(function (l) { return l.replace(/[ \t\u00A0]+/g, " ").trim(); })
      .join("\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  /** Mantém só os dígitos; adiciona DDI 55 se vier só DDD+número. Retorna "" se inválido. */
  function normalizePhone(raw) {
    if (!isFilled(String(raw || ""))) return "";
    var d = String(raw).replace(/\D/g, "");
    if (d.indexOf("00") === 0) d = d.slice(2);
    if (d.length === 10 || d.length === 11) d = "55" + d;
    if (d.length < 12 || d.length > 13) return "";
    return d;
  }

  /**
   * Monta a mensagem do orçamento.
   * data = { servicos: [string], modelo, ano, descricao, nome }
   */
  function buildMessage(data, empresa) {
    data = data || {};
    var nomeEmpresa = cleanText(empresa) || "LUXCAR";
    var servicos = (Array.isArray(data.servicos) ? data.servicos : [])
      .map(function (s) { return cleanText(s); })
      .filter(Boolean);
    var modelo = cleanText(data.modelo);
    var ano = cleanText(data.ano);
    var descricao = cleanText(data.descricao, true);
    var nome = cleanText(data.nome);

    var lines = ["Olá, " + nomeEmpresa + "! Gostaria de fazer um orçamento.", ""];
    if (servicos.length) {
      lines.push(servicos.length > 1 ? "*Serviços:*" : "*Serviço:*");
      servicos.forEach(function (s) { lines.push("• " + s); });
      lines.push("");
    }
    var veiculo = [modelo, ano].filter(Boolean).join(" – ");
    if (veiculo) lines.push("*Veículo:* " + veiculo);
    if (descricao) lines.push("*Descrição:*", descricao);
    if (nome) lines.push("*Nome:* " + nome);
    lines.push("", "Vou anexar as fotos nesta conversa.");

    return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
  }

  /** Link wa.me com a mensagem codificada. Retorna "" se o telefone for inválido. */
  function buildLink(phone, message) {
    var p = normalizePhone(phone);
    if (!p) return "";
    var base = "https://wa.me/" + p;
    var msg = cleanText(message, true);
    return msg ? base + "?text=" + encodeURIComponent(msg) : base;
  }

  return {
    PLACEHOLDER: PLACEHOLDER,
    isFilled: isFilled,
    cleanText: cleanText,
    normalizePhone: normalizePhone,
    buildMessage: buildMessage,
    buildLink: buildLink,
  };
});
