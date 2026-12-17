/* ==========================================================
   LUXCAR — monta o conteúdo a partir do config.js
   ========================================================== */
(function () {
  "use strict";
  var C = window.LUXCAR_CONFIG;
  var W = window.LuxWhats;
  if (!C || !W) { console.warn("[LUXCAR] config.js ou whatsapp.js não carregou."); return; }

  var filled = W.isFilled;
  var $ = function (s, r) { return (r || document).querySelector(s); };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var ICONS = {
    seat: '<path d="M8 3.5h3.2c.8 0 1.4.6 1.5 1.3l1 7.7H18a2 2 0 0 1 2 2V17H8.6L6.6 5.4a1.6 1.6 0 0 1 1.4-1.9z"/><path d="M9 17v3.5M18 17v3.5"/>',
    spray: '<path d="M10 4h6v4h-6z"/><path d="M12 8v3h-5l-3 1.5V14l3 1.5h5"/><path d="M12 11h6l1 9h-4l-.6-5"/><path d="M2 9.5l1.5.6M2 13h1.5M2 16.5l1.5-.6"/>',
    dash: '<path d="M3 15a9 9 0 0 1 18 0"/><path d="M3 15h18v3H3z"/><path d="M12 15l3.5-4.5"/><circle cx="12" cy="15" r="1"/>',
    floor: '<path d="M4 8l8-4 8 4-8 4z"/><path d="M4 12l8 4 8-4"/><path d="M4 16l8 4 8-4"/>',
    needle: '<path d="M19 3L7 15"/><circle cx="17.5" cy="4.5" r="1"/><path d="M7 15l-2.5 4.5L9 17"/><path d="M5 9c3 0 3 3 6 3s3 3 6 3" stroke-dasharray="2 2"/>',
  };
  var SEAL_ICONS = {
    experience: '<circle cx="12" cy="9" r="5.5"/><path d="M8.5 13.8 7 21l5-2.6L17 21l-1.5-7.2"/>',
    certified: '<path d="M12 3 5 6v6c0 4.5 3 7.7 7 9 4-1.3 7-4.5 7-9V6l-7-3z"/><path d="M9 12.2l2 2 4.2-4.2"/>',
    material: '<path d="M6 4h12l3 5-9 11L3 9l3-5z"/><path d="M3 9h18M9 4l3 16 3-16"/>',
  };
  var CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

  function imgTag(foto, cls, eager) {
    return '<img' + (cls ? ' class="' + cls + '"' : "") + ' src="' + esc(foto.src) + '" alt="' + esc(foto.alt || "") +
      '" width="1000" height="750"' + (eager ? "" : ' loading="lazy" decoding="async"') + ">";
  }

  /* ---------- Abertura ---------- */
  var heroImg = $(".hero-bg img");
  if (C.fotoAbertura && C.fotoAbertura.src && heroImg) heroImg.src = C.fotoAbertura.src;
  if (filled(C.empresa && C.empresa.frase)) $("#hero-title").textContent = C.empresa.frase;

  var heroSeals = $("#hero-seals");
  if (heroSeals && Array.isArray(C.selosHero) && C.selosHero.length) {
    heroSeals.innerHTML = C.selosHero.map(function (s) {
      var ic = SEAL_ICONS[s.icone] || SEAL_ICONS.certified;
      return '<li class="hero-seal"><span class="hero-seal-icon" aria-hidden="true"><svg viewBox="0 0 24 24">' + ic + "</svg></span><span>" + esc(s.texto) + "</span></li>";
    }).join("");
  }

  /* ---------- Antes e depois ---------- */
  var baList = $("#ba-list");
  var baFootnote = $("#ba-footnote");
  if (baList && Array.isArray(C.antesDepois) && C.antesDepois.length) {
    var hasExample = C.antesDepois.some(function (p) { return Boolean(p.exemplo); });
    baList.innerHTML = C.antesDepois.map(function (p) {
      return '<figure class="ba" data-reveal>' +
        '<div class="ba-stage" style="--pos:50%">' +
        imgTag(p.depois, "ba-img ba-after") +
        '<div class="ba-before-wrap">' + imgTag(p.antes, "ba-img ba-before") + "</div>" +
        '<span class="ba-label ba-label-before" aria-hidden="true">Antes</span>' +
        '<span class="ba-label ba-label-after" aria-hidden="true">Depois</span>' +
        '<div class="ba-handle" role="slider" tabindex="0" aria-label="Comparar antes e depois' + (p.titulo ? ": " + esc(p.titulo) : "") +
        '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" aria-valuetext="50% antes"><span class="ba-knob" aria-hidden="true"></span></div>' +
        "</div>" +
        (C.antesDepois.length > 1 && p.titulo ? '<figcaption class="ba-title">' + esc(p.titulo) + "</figcaption>" : "") +
        "</figure>";
    }).join("");
    if (baFootnote) baFootnote.hidden = !hasExample;
  }

  /* ---------- Serviços ---------- */
  var grid = $("#services-grid");
  var choices = $("#service-choices");
  if (Array.isArray(C.servicos)) {
    if (grid) {
      grid.innerHTML = C.servicos.map(function (s) {
        return '<li class="service-card" data-reveal>' +
          (s.foto ? '<div class="service-media">' + imgTag(s.foto) + "</div>" : "") +
          '<div class="service-body">' +
          (s.foto ? '<span class="service-icon" aria-hidden="true"><svg viewBox="0 0 24 24">' + (ICONS[s.icone] || ICONS.needle) + "</svg></span>" : "") +
          "<h3>" + esc(s.titulo) + "</h3><p>" + esc(s.descricao) + "</p>" +
          '<button type="button" class="service-cta" data-service="' + esc(s.id) + '">Orçar este serviço<span class="sr-only">: ' + esc(s.titulo) + "</span></button>" +
          "</div></li>";
      }).join("");
    }
    if (choices) {
      choices.innerHTML = C.servicos.map(function (s) {
        return '<label class="choice"><input type="checkbox" name="servicos" value="' + esc(s.id) + '" data-label="' + esc(s.titulo) + '">' +
          '<span class="choice-box"><span class="choice-check">' + CHECK + "</span><span>" + esc(s.titulo) + "</span></span></label>";
      }).join("");
    }
  }

  /* ---------- Sobre ---------- */
  if (C.sobre) {
    var ap = $("#about-paragraphs");
    if (ap) {
      if (Array.isArray(C.sobre.blocos) && C.sobre.blocos.length) {
        ap.innerHTML = C.sobre.blocos.map(function (b) {
          return '<div class="about-block">' +
            (filled(b.titulo) ? "<h3>" + esc(b.titulo) + "</h3>" : "") +
            (filled(b.texto) ? "<p>" + esc(b.texto) + "</p>" : "") +
            "</div>";
        }).join("");
      } else if (Array.isArray(C.sobre.paragrafos)) {
        ap.innerHTML = C.sobre.paragrafos.filter(filled).map(function (p) {
          return "<p>" + esc(p) + "</p>";
        }).join("");
      }
    }
    var st = $("#about-stats");
    var dest = (C.sobre.destaques || []).filter(function (d) { return filled(d.valor) && filled(d.rotulo); });
    if (st && dest.length) {
      st.innerHTML = dest.map(function (d) { return "<li><strong>" + esc(d.valor) + "</strong><span>" + esc(d.rotulo) + "</span></li>"; }).join("");
      st.hidden = false;
    }
    if (C.sobre.foto) {
      var ai = $("#about-img");
      if (ai) { ai.src = C.sobre.foto.src; ai.alt = C.sobre.foto.alt || ""; }
    }
  }

  /* ---------- Depoimentos ---------- */
  var tw = $("#testimonials");
  var tCta = $("#testimonials-cta");
  var btnAvaliar = $("#btn-avaliar-google");
  var deps = (C.depoimentos || []).filter(function (d) { return filled(d.texto) && filled(d.nome); });
  var insta = filled(C.contato && C.contato.instagram) ? C.contato.instagram.replace(/^@/, "") : "";
  var gLinks = C.avaliacoesGoogle || {};
  var linkVerPadrao = filled(gLinks.linkVer) ? gLinks.linkVer : "";
  var linkAvaliar = filled(gLinks.linkAvaliar) ? gLinks.linkAvaliar : linkVerPadrao;

  function renderStars(n) {
    var count = Math.max(1, Math.min(5, Math.round(Number(n) || 5)));
    var svgs = "";
    for (var i = 1; i <= 5; i++) {
      svgs += '<svg viewBox="0 0 24 24" class="star' + (i <= count ? " is-on" : "") + '" aria-hidden="true">' +
        '<path d="M12 2.4l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.3 6.1 20.4l1.2-6.5-4.8-4.6 6.6-.9z"/></svg>';
    }
    return '<span class="testimonial-stars" role="img" aria-label="' + count + ' de 5 estrelas">' + svgs + "</span>";
  }

  if (tw) {
    if (deps.length) {
      tw.innerHTML = deps.map(function (d) {
        var href = filled(d.link) ? d.link : linkVerPadrao;
        return '<figure class="testimonial" data-reveal>' +
          '<div class="testimonial-head">' +
          '<strong class="testimonial-name">' + esc(d.nome) + "</strong>" +
          renderStars(d.estrelas) +
          "</div>" +
          "<blockquote><p>" + esc(d.texto) + "</p></blockquote>" +
          '<figcaption class="testimonial-foot">' +
          (filled(d.veiculo) ? '<span class="testimonial-vehicle">' + esc(d.veiculo) + "</span>" : "") +
          (href ? '<a class="testimonial-link" href="' + esc(href) + '" target="_blank" rel="noopener">Ver no Google</a>' : "") +
          "</figcaption></figure>";
      }).join("");
    } else {
      tw.innerHTML = '<p class="placeholder-note" data-reveal>Avaliações de clientes em breve por aqui.' +
        (insta ? '<br>Enquanto isso, acompanhe nossos trabalhos no Instagram: <a href="https://www.instagram.com/' + esc(insta) + '/" target="_blank" rel="noopener">@' + esc(insta) + "</a>" : "") +
        "</p>";
    }
  }
  if (tCta && btnAvaliar) {
    if (linkAvaliar) {
      btnAvaliar.href = linkAvaliar;
      tCta.hidden = false;
    } else {
      tCta.hidden = true;
    }
  }

  /* ---------- Contato ---------- */
  var E = C.endereco || {};
  var cidadeUf = [E.cidade, E.estado].filter(filled).join(" – ");
  var enderecoPartes = [E.rua, E.bairro, cidadeUf, filled(E.cep) ? "CEP " + E.cep : ""].filter(filled);
  var enderecoOk = filled(E.rua) && filled(E.cidade);
  var ce = $("#c-endereco");
  if (ce && enderecoOk) ce.textContent = enderecoPartes.join(", ");

  var ch = $("#c-horarios");
  if (ch) {
    var horariosValidos = (Array.isArray(C.horarios) ? C.horarios : []).filter(function (h) {
      return filled(h.dias) && filled(h.horas);
    });
    if (horariosValidos.length) {
      ch.innerHTML = horariosValidos.map(function (h) {
        return "<li><span>" + esc(h.dias) + ":</span> <span>" + esc(h.horas) + "</span></li>";
      }).join("");
    } else {
      ch.innerHTML = "<li>Consulte pelo WhatsApp</li>";
    }
  }

  var phone = W.normalizePhone(C.contato && C.contato.whatsapp);
  var nome = (C.empresa && C.empresa.nome) || "LUXCAR";
  var genericLink = W.buildLink(phone, "Olá, " + nome + "! Vim pelo site e gostaria de fazer um orçamento.");
  var cw = $("#c-whats");
  if (cw && genericLink) {
    cw.href = genericLink; cw.target = "_blank"; cw.rel = "noopener";
    cw.textContent = filled(C.contato.telefoneExibicao) ? C.contato.telefoneExibicao : "+" + phone;
  }
  var fl = $("#whats-float");
  if (fl) {
    if (genericLink) fl.href = genericLink;
    else { fl.href = "#orcamento"; fl.removeAttribute("target"); }
  }

  var ci = $("#c-insta"), cii = $("#c-insta-item");
  if (insta && ci) { ci.href = "https://www.instagram.com/" + insta + "/"; ci.textContent = "@" + insta; }
  else if (cii) cii.hidden = true;

  var map = $("#c-map");
  var query = enderecoPartes.join(", ");
  if (map && enderecoOk) {
    map.innerHTML = '<iframe title="Mapa: localização da ' + esc(nome) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=' +
      encodeURIComponent(query) + '&output=embed"></iframe>';
  }
  var rota = $("#c-rota");
  if (rota) {
    var rotaHref = filled(E.linkMapa) ? E.linkMapa : enderecoOk ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query) : "";
    if (rotaHref) { rota.href = rotaHref; rota.hidden = false; }
  }

  /* ---------- Ano no rodapé ---------- */
  var ya = $("#ano-atual");
  if (ya) ya.textContent = String(new Date().getFullYear());

  /* ---------- SEO local ---------- */
  if (filled(E.cidade)) {
    document.title = nome + " Tapeçaria do Futuro | Tapeçaria automotiva em " + E.cidade + (filled(E.estado) ? " – " + E.estado : "");
  }
  var site = filled(C.empresa && C.empresa.url) ? C.empresa.url : "";
  var ld = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: nome + " – " + ((C.empresa && C.empresa.slogan) || "Tapeçaria do Futuro"),
    description: "Tapeçaria automotiva: restauração e pintura de bancos de couro, restauração de painéis, piso vinílico e tapeçaria em geral.",
    image: site ? site.replace(/\/?$/, "/") + "assets/logo.jpg" : undefined,
    url: site || undefined,
    telephone: phone ? "+" + phone : undefined,
    sameAs: insta ? ["https://www.instagram.com/" + insta + "/"] : undefined,
    address: enderecoOk ? {
      "@type": "PostalAddress",
      streetAddress: E.rua,
      addressLocality: E.cidade,
      addressRegion: filled(E.estado) ? E.estado : undefined,
      postalCode: filled(E.cep) ? E.cep : undefined,
      addressCountry: "BR",
    } : undefined,
    areaServed: filled(E.cidade) ? E.cidade : undefined,
    makesOffer: (C.servicos || []).map(function (s) { return { "@type": "Offer", itemOffered: { "@type": "Service", name: s.titulo } }; }),
  };
  var sc = document.createElement("script");
  sc.type = "application/ld+json";
  sc.textContent = JSON.stringify(ld);
  document.head.appendChild(sc);
})();
