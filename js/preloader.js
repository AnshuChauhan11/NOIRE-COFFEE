export async function preload(sequence, motion) {
  const loader = document.getElementById("loader");
  if (!loader) return;
  if (!motion) {
    loader.remove();
    return;
  }
  const logo = loader.querySelector(".logo");
  logo.innerHTML = [...logo.textContent]
    .map((c) => "<b>" + c + "</b>")
    .join("");
  gsap.from(logo.children, {
    opacity: 0,
    y: 30,
    stagger: 0.05,
    duration: 0.32,
  });
  const tasks = [1, 2, 3, 4]
    .map((n) => sequence.load(n))
    .concat(
      document.fonts.load("400 85px Bodoni"),
      document.fonts.load("500 16px Manrope"),
      document.fonts.load("italic 500 70px Cormorant"),
    );
  let done = 0;
  await Promise.allSettled(
    tasks.map((t) =>
      t.finally(() => {
        const p = ++done / tasks.length;
        gsap.to("#bar", { scaleX: p, duration: 0.2 });
        loader.querySelector("span").textContent = Math.round(p * 100) + "%";
      }),
    ),
  );
  gsap.to(loader, {
    delay: 0.22,
    clipPath: "inset(0 0 100% 0)",
    duration: 0.6,
    onComplete: () => loader.remove(),
  });
}
