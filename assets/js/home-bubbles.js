(() => {
  const root = document.documentElement;
  try {
    window.sessionStorage.setItem("home-intro-seen", "1");
  } catch (error) {}
  if (window.location.hash === "#about") root.classList.remove("home-intro-active");
  if (!root.classList.contains("home-intro-active")) return;

  const intro = document.querySelector(".home-intro");
  const field = intro.querySelector(".home-bubbles");
  const about = document.getElementById("about");
  const header = document.querySelector(".site-header");
  const bubbles = Array.from(field.querySelectorAll(".home-bubble"), (element, index) => {
    const direction = index * 2.4;
    const speed = 20 + (index % 6) * 4;
    return {
      element,
      x: 0,
      y: 0,
      originX: 0,
      originY: 0,
      driftX: Math.cos(direction) * speed,
      driftY: Math.sin(direction) * speed,
      phase: direction,
      currentX: 0,
      currentY: 0,
    };
  });
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const currentReach = 160;
  const hoverReach = 48;
  const hoverGrowth = 0.14;
  const maxCurrent = 110;
  let pointer = null;
  let currentX = 0;
  let currentY = 0;
  let frameId = null;
  let lastFrameTime = 0;
  let drag = null;
  let introTimer;
  let introFinished = false;

  function showAbout() {
    if (!root.classList.contains("home-intro-active")) return;
    const focusWasInIntro = intro.contains(document.activeElement);
    root.classList.remove("home-intro-active");
    intro.inert = true;
    window.clearTimeout(introTimer);
    introFinished = false;
    finishDrag();
    releasePointer();
    stopMotion();
    if (focusWasInIntro) about.focus({ preventScroll: true });
  }

  function startIntroTimer() {
    window.clearTimeout(introTimer);
    if (document.hidden || !root.classList.contains("home-intro-active")) return;
    introTimer = window.setTimeout(() => {
      introFinished = true;
      if (!drag) showAbout();
    }, 4000);
  }

  document.addEventListener("visibilitychange", startIntroTimer);
  window.addEventListener("hashchange", () => {
    if (window.location.hash === "#about") showAbout();
  });
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) showAbout();
  });
  startIntroTimer();

  function measureField() {
    const width = field.clientWidth;
    const height = field.clientHeight;
    const headerHeight = header.offsetHeight;
    for (const bubble of bubbles) {
      const { element } = bubble;
      bubble.radius = element.offsetWidth / 2;
      const originX = element.offsetLeft + bubble.radius;
      const originY = element.offsetTop + bubble.radius;
      const padding = bubble.radius * (1 + hoverGrowth);
      bubble.x += originX - bubble.originX;
      bubble.y += originY - bubble.originY;
      bubble.originX = originX;
      bubble.originY = originY;
      bubble.minX = padding;
      bubble.maxX = width - padding;
      bubble.maxY = height - padding;
      bubble.minY = Math.min(headerHeight + padding, bubble.maxY);
    }
  }

  function placeBubble(bubble, x, y) {
    bubble.x = Math.min(bubble.maxX, Math.max(bubble.minX, x));
    bubble.y = Math.min(bubble.maxY, Math.max(bubble.minY, y));
    bubble.element.style.translate = `${bubble.x - bubble.originX}px ${bubble.y - bubble.originY}px`;
  }

  function moveBubbles(time) {
    const elapsed = Math.min(32, Math.max(0, time - lastFrameTime));
    const seconds = elapsed / 1000;
    const currentDecay = Math.exp(-elapsed / 210);
    const response = 1 - Math.exp(-elapsed / 130);
    const fieldBounds = pointer && field.getBoundingClientRect();
    currentX *= currentDecay;
    currentY *= currentDecay;
    lastFrameTime = time;

    for (const bubble of bubbles) {
      if (drag?.bubble === bubble) continue;
      let targetX = 0;
      let targetY = 0;
      let scale = 1;
      if (pointer) {
        const dx = fieldBounds.left + bubble.x - pointer.x;
        const dy = fieldBounds.top + bubble.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        const edgeDistance = Math.max(0, distance - bubble.radius);
        const proximity = Math.max(0, 1 - edgeDistance / currentReach);
        const hover = Math.max(0, 1 - edgeDistance / hoverReach);
        scale += hoverGrowth * hover ** 2;

        // Nearby bubbles pick up the pointer's current while remaining easy to click.
        const flow = 1 - hover * 0.55;
        const push = 58 * proximity ** 2 / Math.max(distance, 12);
        targetX = flow * (dx * push + currentX * proximity);
        targetY = flow * (dy * push + currentY * proximity);
      }

      bubble.currentX += (targetX - bubble.currentX) * response;
      bubble.currentY += (targetY - bubble.currentY) * response;
      const wave = time / 1800 + bubble.phase;
      const x = bubble.x + (bubble.driftX + Math.sin(wave) * 8 + bubble.currentX) * seconds;
      const y = bubble.y + (bubble.driftY + Math.cos(wave) * 7 + bubble.currentY) * seconds;
      placeBubble(bubble, x, y);
      if (x !== bubble.x) {
        bubble.driftX = Math.max(9, Math.abs(bubble.driftX)) * Math.sign(bubble.x - x);
        bubble.currentX = 0;
      }
      if (y !== bubble.y) {
        bubble.driftY = Math.max(8, Math.abs(bubble.driftY)) * Math.sign(bubble.y - y);
        bubble.currentY = 0;
      }
      bubble.element.style.scale = scale > 1 ? scale.toFixed(3) : "";
    }

    frameId = requestAnimationFrame(moveBubbles);
  }

  function startMotion() {
    if (!root.classList.contains("home-intro-active") || reducedMotion.matches || frameId !== null) return;
    lastFrameTime = performance.now();
    frameId = requestAnimationFrame(moveBubbles);
  }

  function stopMotion() {
    cancelAnimationFrame(frameId);
    frameId = null;
  }

  measureField();
  window.addEventListener("resize", measureField, { passive: true });
  startMotion();

  field.addEventListener("pointermove", (event) => {
    if (drag) {
      if (event.pointerId !== drag.pointerId) return;
      const dx = event.clientX - drag.startX;
      const dy = event.clientY - drag.startY;
      if (Math.hypot(dx, dy) > 5) drag.moved = true;
      if (drag.moved) {
        placeBubble(drag.bubble, drag.x + dx, drag.y + dy);
      }
      return;
    }
    if (reducedMotion.matches || event.pointerType !== "mouse") return;
    if (pointer) {
      currentX += (event.clientX - pointer.x) * 0.6;
      currentY += (event.clientY - pointer.y) * 0.6;
      const limit = Math.max(1, Math.hypot(currentX, currentY) / maxCurrent);
      currentX /= limit;
      currentY /= limit;
    }
    pointer = { x: event.clientX, y: event.clientY };
    startMotion();
  }, { passive: true });

  function releasePointer() {
    pointer = null;
    currentX = 0;
    currentY = 0;
  }

  field.addEventListener("pointerdown", (event) => {
    if (reducedMotion.matches || drag || event.button !== 0) return;
    const bubble = bubbles.find(({ element }) => element === event.target);
    if (!bubble) return;
    releasePointer();
    drag = {
      bubble,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      x: bubble.x,
      y: bubble.y,
      moved: false,
    };
    bubble.currentX = 0;
    bubble.currentY = 0;
    bubble.element.classList.add("is-held");
    bubble.element.setPointerCapture(event.pointerId);
  });

  function finishDrag(event) {
    if (!drag || (event && event.pointerId !== drag.pointerId)) return;
    const { bubble, moved, pointerId } = drag;
    drag = null;
    bubble.element.classList.remove("is-held");
    if (bubble.element.hasPointerCapture(pointerId)) bubble.element.releasePointerCapture(pointerId);

    if (event?.type === "pointerup" && !moved) {
      bubble.element.classList.add("is-popping");
    }
    if (introFinished) showAbout();
  }

  field.addEventListener("pointerup", finishDrag);
  field.addEventListener("pointercancel", finishDrag);
  field.addEventListener("lostpointercapture", finishDrag);
  field.addEventListener("animationend", (event) => {
    if (event.animationName === "home-bubble-pop") event.target.classList.remove("is-popping");
  });
  field.addEventListener("pointerleave", releasePointer);
  window.addEventListener("blur", () => {
    releasePointer();
    finishDrag();
  });
  reducedMotion.addEventListener("change", () => {
    if (!reducedMotion.matches) {
      startMotion();
      return;
    }
    releasePointer();
    finishDrag();
    stopMotion();
    for (const bubble of bubbles) {
      bubble.x = bubble.originX;
      bubble.y = bubble.originY;
      bubble.currentX = 0;
      bubble.currentY = 0;
      bubble.element.classList.remove("is-popping");
      bubble.element.style.translate = "";
      bubble.element.style.scale = "";
    }
  });
})();
