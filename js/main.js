import { $, setup } from "./ui.js";
import { navigation } from "./navigation.js";
import { preload } from "./preloader.js";
import { scrolling } from "./smooth-scroll.js";
import { transitions } from "./page-transitions.js";
import { animate } from "./animations.js";
import { FrameSequence } from "./frame-sequence.js";
import { collectionView } from "./collection.js";
import { origins, sensory } from "./origins.js";
import { brewing } from "./brewing.js";
import { gallery } from "./gallery.js";
import { journal } from "./journal.js";
import { forms } from "./forms.js";
gsap.registerPlugin(ScrollTrigger);
const motion = !matchMedia("(prefers-reduced-motion:reduce)").matches;
const smooth = scrolling(motion);
setup(smooth);
navigation(motion, smooth);
transitions(motion);
if ($("#collection")) collectionView(motion, smooth);
if ($("#origins")) origins();
if ($("#flavors")) sensory();
if ($("#brew")) brewing();
if ($("#grid")) gallery();
if ($("#library")) journal();
if ($("form")) forms();
async function init() {
  const stage = $("#cinema");
  if (stage) {
    const sequence = motion ? new FrameSequence(stage) : null;
    await preload(sequence, motion);
    sequence?.start();
    addEventListener("pagehide", (e) => {
      if (!e.persisted) sequence?.destroy();
    });
  }
  if (motion) animate();
  const host = $("#webgl");
  if (host) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        import("./three-scene.js")
          .then((m) => m.scene(motion, host))
          .catch(() => host.parentElement.classList.remove("live"));
      },
      { rootMargin: "160px" },
    );
    observer.observe(host);
  }
  if (motion)
    document.querySelectorAll(".chapters article").forEach((el) => {
      gsap.from(el, {
        opacity: 0.32,
        y: 44,
        scrollTrigger: {
          trigger: el,
          start: "top 98%",
          end: "top 56%",
          scrub: 0.5,
        },
      });
    });
  await document.fonts.ready;
  ScrollTrigger.refresh();
  if (location.hash) {
    const target = document.getElementById(location.hash.slice(1));
    if (target)
      smooth
        ? smooth.scrollTo(target, { immediate: true })
        : target.scrollIntoView();
  }
}
init();
