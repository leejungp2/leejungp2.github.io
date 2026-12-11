(function () {
  const lights = document.querySelector(".home-lights");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const verticalBands = [[74, 88], [16, 34], [41, 61]];
  const orbs = [...lights.children].map((element, index) => {
    const style = getComputedStyle(element);
    const origin = {
      x: parseFloat(style.getPropertyValue("--light-x")),
      y: parseFloat(style.getPropertyValue("--light-y")),
    };
    return { element, origin, firstBand: index, animation: null };
  });

  function resetPointer() {
    lights.style.removeProperty("--pointer-x");
    lights.style.removeProperty("--pointer-y");
  }

  function drift(orb, from) {
    const waypoints = verticalBands.map((_, index) => {
      const [top, bottom] = verticalBands[(orb.firstBand + index) % verticalBands.length];
      return {
        x: 14 + Math.random() * 72,
        y: top + Math.random() * (bottom - top),
      };
    });
    const keyframes = [from, ...waypoints].map(({ x, y }) => ({
      transform: `translate(${x - orb.origin.x}vw, ${y - orb.origin.y}dvh)`,
      easing: "ease-in-out",
    }));
    const animation = orb.element.animate(keyframes, {
      duration: 9900 + Math.random() * 1800,
      fill: "forwards",
    });
    orb.animation = animation;
    animation.onfinish = () => {
      drift(orb, waypoints[waypoints.length - 1]);
      animation.cancel();
    };
  }

  function syncMotion() {
    resetPointer();
    for (const orb of orbs) {
      if (orb.animation) {
        orb.animation.onfinish = null;
        orb.animation.cancel();
        orb.animation = null;
      }
      if (!reducedMotion.matches) drift(orb, orb.origin);
    }
  }

  window.addEventListener("pointermove", (event) => {
    if (reducedMotion.matches || event.pointerType !== "mouse") return;
    const x = (event.clientX / window.innerWidth - 0.5) * 112;
    const y = (event.clientY / window.innerHeight - 0.5) * 88;
    lights.style.setProperty("--pointer-x", x + "px");
    lights.style.setProperty("--pointer-y", y + "px");
  }, { passive: true });

  document.documentElement.addEventListener("pointerleave", resetPointer);
  window.addEventListener("blur", resetPointer);
  reducedMotion.addEventListener("change", syncMotion);
  syncMotion();
})();
