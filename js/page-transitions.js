export function transitions(motion) {
  if (!motion) return;
  const curtain = document.querySelector("#curtain");
  function clear() {
    gsap.set(curtain, { yPercent: 100, visibility: "hidden" });
  }
  addEventListener("pageshow", clear);
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (
      !a ||
      e.defaultPrevented ||
      e.button ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      a.hasAttribute("download") ||
      a.target ||
      a.origin !== location.origin ||
      (a.pathname === location.pathname && a.search === location.search)
    )
      return;
    e.preventDefault();
    gsap.fromTo(
      curtain,
      { visibility: "visible", yPercent: 100 },
      {
        yPercent: 0,
        duration: 0.42,
        ease: "power3.inOut",
        onComplete: () => location.assign(a.href),
      },
    );
  });
}
