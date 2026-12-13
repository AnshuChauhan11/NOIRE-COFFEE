import { $, choices, path, modal } from "./ui.js";
export function navigation(motion, smooth) {
  const menu = $("#menu"),
    header = $("header"),
    dialog = $("dialog");
  function toggle(open) {
    header.classList.toggle("open", open);
    document.querySelector("main").inert = open;
    document.querySelector("footer").inert = open;
    menu.setAttribute("aria-expanded", open);
    menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (open) {
      smooth?.stop();
      if (motion)
        gsap.fromTo(
          "nav a",
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.07,
            overwrite: true,
          },
        );
      $("nav a").focus();
    } else smooth?.start();
  }
  menu.onclick = () => toggle(!header.classList.contains("open"));
  header
    .querySelectorAll("a")
    .forEach((a) => (a.onclick = () => toggle(false)));
  matchMedia("(max-width:900px)").onchange = () => toggle(false);
  document.addEventListener("keydown", (e) => {
    if (header.classList.contains("open")) {
      if (e.key === "Escape") {
        toggle(false);
        menu.focus();
      }
      if (e.key === "Tab") {
        const links = [...document.querySelectorAll("nav a"), menu];
        e.preventDefault();
        links[
          (links.indexOf(document.activeElement) +
            (e.shiftKey ? -1 : 1) +
            links.length) %
            links.length
        ].focus();
      }
    }
  });
  function scroll() {
    const h = $("header");
    h.classList.toggle("stuck", scrollY > 50);
    h.classList.toggle(
      "pale",
      [...document.querySelectorAll(".light")].some((s) => {
        const b = s.getBoundingClientRect();
        return b.top <= 40 && b.bottom > 40;
      }),
    );
    $("#progress").style.transform =
      "scaleX(" +
      scrollY /
        Math.max(1, document.documentElement.scrollHeight - innerHeight) +
      ")";
  }

  addEventListener("scroll", scroll, { passive: true });
  scroll();
}
