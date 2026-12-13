export function scrolling(motion) {
  let smooth;
  if (motion) {
    smooth = new Lenis({ anchors: true, lerp: 0.105 });
    smooth.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => smooth.raf(t * 1000));
  }
  return smooth;
}
