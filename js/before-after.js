/* ==========================================================
   LUXCAR — comparador antes/depois
   Pointer Events (mouse, toque e caneta) + teclado.
   ========================================================== */
(function () {
  "use strict";

  function init(stage) {
    var handle = stage.querySelector(".ba-handle");
    if (!handle || stage.dataset.baReady) return;
    stage.dataset.baReady = "1";
    var pos = 50;
    var dragging = false;
    var startX = 0, startY = 0, decided = false, pointerId = null, isTouch = false;

    function set(p) {
      pos = Math.max(0, Math.min(100, p));
      var r = Math.round(pos * 10) / 10;
      stage.style.setProperty("--pos", r + "%");
      handle.setAttribute("aria-valuenow", String(Math.round(pos)));
      handle.setAttribute("aria-valuetext", Math.round(pos) + "% antes");
    }
    function fromClientX(clientX) {
      var rect = stage.getBoundingClientRect();
      if (!rect.width) return pos;
      return ((clientX - rect.left) / rect.width) * 100;
    }

    function begin(clientX, id, touch) {
      dragging = true;
      stage.classList.add("is-dragging");
      if (!touch && id != null) {
        try { stage.setPointerCapture(id); } catch (_) {}
      }
      set(fromClientX(clientX));
    }

    stage.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (e.pointerType === "touch") return; // toque tratado via Touch Events para não conflitar com scroll vertical
      pointerId = e.pointerId;
      isTouch = false;
      decided = true;
      begin(e.clientX, e.pointerId, false);
    });

    stage.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch" || e.pointerId !== pointerId || !dragging) return;
      e.preventDefault();
      set(fromClientX(e.clientX));
    });

    function endPointer(e) {
      if (e.pointerType === "touch" || e.pointerId !== pointerId) return;
      dragging = false; decided = false; pointerId = null;
      stage.classList.remove("is-dragging");
    }
    stage.addEventListener("pointerup", endPointer);
    stage.addEventListener("pointercancel", endPointer);
    stage.addEventListener("lostpointercapture", function () {
      if (!isTouch) { dragging = false; stage.classList.remove("is-dragging"); }
    });

    // Touch Events dedicados: permite rolagem vertical fluida e arraste horizontal contínuo
    stage.addEventListener("touchstart", function (e) {
      if (e.touches.length !== 1) return;
      var t = e.touches[0];
      isTouch = true;
      startX = t.clientX; startY = t.clientY;
      if (e.target === handle || handle.contains(e.target)) {
        decided = true;
        begin(t.clientX, null, true);
      } else {
        decided = false;
        dragging = false;
      }
    }, { passive: true });

    stage.addEventListener("touchmove", function (e) {
      if (!isTouch || e.touches.length !== 1) return;
      var t = e.touches[0];
      if (!decided) {
        var dx = Math.abs(t.clientX - startX), dy = Math.abs(t.clientY - startY);
        if (dx < 6 && dy < 6) return;
        decided = true;
        if (dx > dy) begin(t.clientX, null, true);
        else { isTouch = false; return; }
      }
      if (!dragging) return;
      e.preventDefault();
      set(fromClientX(t.clientX));
    }, { passive: false });

    function endTouch(e) {
      if (!isTouch) return;
      if (!decided && e.type === "touchend" && e.changedTouches && e.changedTouches[0]) {
        set(fromClientX(e.changedTouches[0].clientX));
      }
      dragging = false; decided = false; isTouch = false;
      stage.classList.remove("is-dragging");
    }
    stage.addEventListener("touchend", endTouch, { passive: true });
    stage.addEventListener("touchcancel", endTouch, { passive: true });

    handle.addEventListener("keydown", function (e) {
      var step = e.shiftKey ? 10 : 2;
      var map = { ArrowLeft: -step, ArrowDown: -step, ArrowRight: step, ArrowUp: step, PageDown: -10, PageUp: 10 };
      if (e.key in map) { e.preventDefault(); set(pos + map[e.key]); }
      else if (e.key === "Home") { e.preventDefault(); set(0); }
      else if (e.key === "End") { e.preventDefault(); set(100); }
    });

    // evita arrastar a imagem "fantasma"
    stage.addEventListener("dragstart", function (e) { e.preventDefault(); });

    set(50);
  }

  function initAll() { document.querySelectorAll(".ba-stage").forEach(init); }
  window.LuxBeforeAfter = { init: init, initAll: initAll };
  initAll();
})();
