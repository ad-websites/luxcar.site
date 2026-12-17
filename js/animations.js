/* ==========================================================
   LUXCAR — animações de rolagem (GSAP + ScrollTrigger)
   Carregado por último. Se o GSAP falhar ou o visitante preferir
   menos movimento, nada é escondido: o conteúdo já está visível.
   ========================================================== */
(function () {
  "use strict";
  var gsap = window.gsap, ST = window.ScrollTrigger;
  if (!gsap || !ST) { console.info("[LUXCAR] GSAP indisponível: animações de rolagem desativadas (conteúdo permanece visível)."); return; }
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  try {
    gsap.registerPlugin(ST);
    document.documentElement.classList.add("anim-on");

    // Revelação suave de blocos (usa opacity em vez de autoAlpha para nunca bloquear foco por teclado)
    gsap.utils.toArray("[data-reveal]:not(.service-card):not(.step)").forEach(function (el) {
      gsap.from(el, {
        y: 28, opacity: 0, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      });
    });

    // Cards de serviço em sequência
    var cards = gsap.utils.toArray(".service-card");
    if (cards.length) {
      gsap.set(cards, { y: 36, opacity: 0 });
      ST.batch(cards, {
        start: "top 92%", once: true,
        onEnter: function (batch) {
          gsap.to(batch, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.12, overwrite: true, clearProps: "transform" });
        },
      });
    }

    // Passos: costura se desenhando conforme a rolagem
    var mm = gsap.matchMedia();
    mm.add({ desk: "(min-width: 900px)", mob: "(max-width: 899px)" }, function (ctx) {
      var prop = ctx.conditions.desk ? "scaleX" : "scaleY";
      var from = {}; from[prop] = 0;
      var to = { ease: "none", scrollTrigger: { trigger: ".steps-wrap", start: "top 75%", end: ctx.conditions.desk ? "top 35%" : "bottom 70%", scrub: 0.6 } };
      to[prop] = 1;
      gsap.fromTo(".steps-line-fill", from, to);
    });
    gsap.utils.toArray(".step").forEach(function (el, i) {
      gsap.from(el, {
        y: 24, opacity: 0, duration: 0.7, ease: "power2.out", delay: i * 0.08,
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    });

    // Garante revelação imediata se o usuário navegar via teclado (Tab) antes do scroll
    document.addEventListener("focusin", function (e) {
      var target = e.target && e.target.closest ? e.target.closest("[data-reveal], .service-card, .step") : null;
      if (target && parseFloat(getComputedStyle(target).opacity) < 0.99) {
        gsap.to(target, { y: 0, opacity: 1, duration: 0.25, overwrite: true, clearProps: "transform" });
      }
    });

    // Parallax leve na foto da abertura (no contêiner, para não brigar com o zoom em CSS)
    gsap.to(".hero-bg", {
      yPercent: 10, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
    });

    // Recalcula posições quando as imagens carregam
    window.addEventListener("load", function () { ST.refresh(); });

    // Recalcula de novo após fontes/layout assentarem
    setTimeout(function () { ST.refresh(); }, 1500);
  } catch (err) {
    console.warn("[LUXCAR] Falha nas animações; exibindo conteúdo sem animação.", err);
    document.documentElement.classList.remove("anim-on");
    if (gsap) gsap.set("[data-reveal], .service-card, .step", { clearProps: "all" });
  }
})();
