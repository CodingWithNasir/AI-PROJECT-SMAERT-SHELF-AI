(() => {
  // Streamlit reruns the script when widgets change. Keep one set of listeners.
  if (window.smartShelfAtmosphere) {
    window.smartShelfAtmosphere.refresh();
    return;
  }
  const root = document.documentElement;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;
  let x = 0, y = 0, scroll = 0;
  const active = () => window.smartShelfMotionEnabled && !document.hidden && !reduced.matches;
  function paint() {
    frame = 0;
    if (!active()) return;
    root.style.setProperty("--air-x", x.toFixed(1) + "px");
    root.style.setProperty("--air-y", y.toFixed(1) + "px");
    root.style.setProperty("--air-scroll", scroll.toFixed(1) + "px");
  }
  function schedule() {
    if (active() && !frame) frame = requestAnimationFrame(paint);
  }
  function refresh() {
    root.dataset.shelfPaused = String(!active());
    if (!active()) {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      for (const key of ["--air-x", "--air-y", "--air-scroll"]) root.style.removeProperty(key);
    }
  }
  document.addEventListener("pointermove", event => {
    if (!active() || event.pointerType !== "mouse") return;
    x = (event.clientX / Math.max(innerWidth, 1) - .5) * 14;
    y = (event.clientY / Math.max(innerHeight, 1) - .5) * 10;
    schedule();
  }, { passive: true });
  document.addEventListener("pointerleave", () => {
    x = 0; y = 0; schedule();
  }, { passive: true });
  document.addEventListener("scroll", event => {
    const target = event.target;
    if (target instanceof Element && target.matches('[data-testid="stMain"]')) {
      scroll = -Math.min(target.scrollTop * .025, 28);
      schedule();
    }
  }, { passive: true, capture: true });
  document.addEventListener("visibilitychange", refresh);
  reduced.addEventListener("change", refresh);
  window.smartShelfAtmosphere = { refresh };
  refresh();
})();
