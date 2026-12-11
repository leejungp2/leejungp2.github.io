(function () {
  const lights = document.querySelector(".home-lights");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function resetPointer() {
    lights.style.removeProperty("--pointer-x");
    lights.style.removeProperty("--pointer-y");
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
  reducedMotion.addEventListener("change", resetPointer);
})();
