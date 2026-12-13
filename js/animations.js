export function animate() {
  const fine = matchMedia("(pointer:fine)").matches;
  if (document.querySelector(".opener h1, #library h1, .page-gallery h1"))
    gsap.from(".opener h1, #library h1, .page-gallery h1", {
      clipPath: "inset(100% 0 0 0)",
      y: 32,
      filter: "blur(5px)",
      duration: 0.9,
      ease: "power3.out",
    });
  document
    .querySelectorAll(".pad>.label")
    .forEach((el) =>
      gsap.from(el, {
        x: -24,
        opacity: 0,
        scrollTrigger: { trigger: el, start: "top 95%", once: true },
      }),
    );
  document.querySelectorAll("figure").forEach((f) => {
    gsap.from(f, {
      clipPath: "inset(12% 0 90% 0)",
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: { trigger: f, start: "top 95%", once: true },
    });
  });
  if (document.querySelector("#origins"))
    gsap.fromTo(
      "#origins figure img",
      { scale: 1.22, yPercent: -8 },
      {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: "#origins figure",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
  document.querySelectorAll(".pad>h2,#sense h2 span").forEach((el) =>
    gsap.from(el, {
      y: 52,
      opacity: 0,
      duration: 1,
      scrollTrigger: { trigger: el, start: "top 92%" },
    }),
  );
  if (document.querySelector("#ritual p")) {
    const p = document.querySelector("#ritual p"),
      words = p.textContent.split(" ");
    p.setAttribute("aria-label", p.textContent);
    p.innerHTML = words
      .map((w) => '<span aria-hidden="true">' + w + "</span>")
      .join(" ");
    gsap.from(p.children, {
      opacity: 0.6,
      stagger: 0.06,
      scrollTrigger: {
        trigger: p,
        start: "top 92%",
        end: "bottom 80%",
        scrub: true,
      },
    });
  }
  if (!fine) return;
  window.addEventListener("pointermove", (e) => {
    gsap.to("#cursor", {
      x: e.clientX,
      y: e.clientY,
      opacity: 1,
      duration: 0.18,
      overwrite: true,
    });
  });
  document.querySelectorAll(".cta,.outline,.pack").forEach((el) => {
    const tilt = el.matches(".pack");
    el.onpointermove = (e) => {
      const b = el.getBoundingClientRect(),
        x = (e.clientX - b.left) / b.width - 0.5,
        y = (e.clientY - b.top) / b.height - 0.5;
      gsap.to(
        el,
        tilt
          ? {
              rotationY: x * 14,
              rotationX: -y * 12,
              transformPerspective: 950,
              overwrite: "auto",
            }
          : { x: x * 10, y: y * 10, overwrite: "auto" },
      );
    };
    el.onpointerleave = () =>
      gsap.to(el, { rotationY: 0, rotationX: 0, x: 0, y: 0 });
  });
}
