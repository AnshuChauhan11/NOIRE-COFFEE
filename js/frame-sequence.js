// Keep a small window of decoded frames. Requests nearest the playhead take priority.
export class FrameSequence {
  constructor(stage) {
    this.stage = stage;
    this.canvas = stage.querySelector("canvas");
    this.ctx = this.canvas.getContext("2d");
    this.slides = [...stage.querySelectorAll(".caption")];
    this.low = navigator.deviceMemory <= 4 || navigator.connection?.saveData;
    this.cache = new Map();
    this.pending = new Map();
    this.failed = new Set();
    this.target = 1;
    this.direction = 1;
    this.generation = 0;
    this.resize();
    this.observer = new ResizeObserver(() => this.resize());
    this.observer.observe(stage);
  }
  url(i) {
    return (
      "assets/frames/" +
      this.format +
      "/frame_" +
      String(i).padStart(4, "0") +
      ".webp"
    );
  }
  resize() {
    const w = this.stage.clientWidth,
      h = this.stage.clientHeight;
    const format = w / h < 1.03 ? "mobile" : "desktop";
    if (format !== this.format) {
      this.format = format;
      this.generation++;
      this.cache.clear();
      this.pending.clear();
      this.failed.clear();
      this.limit = this.low ? 7 : format === "mobile" ? 13 : 18;
    }
    const dpr = Math.min(devicePixelRatio, this.low ? 1 : 1.5, 2400 / w);
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.drawn = null;
    this.paint();
    if (this.ready) this.schedule();
  }
  load(i) {
    if (this.cache.has(i) || this.failed.has(i)) return Promise.resolve();
    if (this.pending.has(i)) return this.pending.get(i);
    const img = new Image(),
      version = this.generation;
    img.src = this.url(i);
    const job = img
      .decode()
      .then(() => {
        if (version !== this.generation) return;
        this.cache.set(i, img);
        if (this.cache.size > this.limit) {
          const far = [...this.cache.keys()]
            .filter((i) => !this.wanted?.has(i))
            .sort(
              (a, b) => Math.abs(b - this.target) - Math.abs(a - this.target),
            )[0];
          this.cache.delete(far);
        }
        this.paint();
      })
      .catch(() => {
        if (version === this.generation) this.failed.add(i);
      })
      .finally(() => {
        if (version !== this.generation) return;
        this.pending.delete(i);
        if (this.ready) this.schedule();
      });
    this.pending.set(i, job);
    return job;
  }
  schedule() {
    const step = this.low ? 3 : 1,
      queue = [this.target];
    for (let k = 1; k < this.limit - 2; k++)
      queue.push(this.target + this.direction * k * step);
    queue.push(this.target - this.direction * step);
    this.wanted = new Set(queue);
    for (const i of queue) {
      if (this.pending.size >= (this.low ? 2 : 4)) break;
      if (i > 0 && i <= 180) this.load(i);
    }
  }
  paint() {
    const frame = [...this.cache.keys()].sort(
      (a, b) => Math.abs(a - this.target) - Math.abs(b - this.target),
    )[0];
    if (!frame || frame === this.drawn) return;
    const img = this.cache.get(frame),
      { width: w, height: h } = this.canvas;
    const s = Math.max(w / img.width, h / img.height),
      dw = img.width * s,
      dh = img.height * s;
    this.ctx.drawImage(
      img,
      (w - dw) * (this.format === "desktop" ? 0.7 : 0.5),
      (h - dh) * 0.55,
      dw,
      dh,
    );
    this.drawn = frame;
    this.canvas.dataset.frame = frame;
  }
  update(p) {
    const index = Math.round(p * 179) + 1;
    if (this.index === index) return;
    this.index = index;
    const next =
      this.low && index < 180 ? 1 + 3 * Math.floor((index - 1) / 3) : index;
    if (next !== this.target) this.direction = Math.sign(next - this.target);
    this.target = next;
    this.paint();
    this.schedule();
    const chapter = Math.floor((index - 1) / 45);
    this.slides.forEach((slide, i) => {
      const d = index - 1 - 45 * i;
      const alpha =
        i !== chapter
          ? 0
          : Math.min(
              1,
              i ? 0.68 + d * 0.1 : 1,
              i === 3 ? 1 : 0.68 + (44 - d) * 0.1,
            );
      gsap.set(slide, {
        autoAlpha: alpha,
        y: (d < 5 ? 1 : -1) * (1 - alpha) * 24,
      });
      slide.inert = i !== chapter;
    });
    this.stage.querySelector(".track i").style.transform = "scaleX(" + p + ")";
    this.stage.querySelector(".number").textContent =
      "0" + (chapter + 1) + " / 04";
  }
  start() {
    this.ready = true;
    this.update(0);
    const play = { p: 0 };
    this.tween = gsap.to(play, {
      p: 1,
      ease: "none",
      onUpdate: () => this.update(play.p),
      scrollTrigger: {
        trigger: this.stage,
        pin: true,
        start: "top top",
        end: () =>
          "+=" +
          Math.round(innerHeight * (this.low ? 1.6 : innerWidth < 900 ? 2 : 3)),
        scrub: 0.62,
        invalidateOnRefresh: true,
      },
    });
  }
  destroy() {
    this.generation++;
    this.ready = false;
    this.observer.disconnect();
    this.tween?.scrollTrigger?.kill();
    this.tween?.kill();
    this.cache.clear();
    this.pending.clear();
  }
}
