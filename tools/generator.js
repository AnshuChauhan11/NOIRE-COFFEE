import * as T from "../assets/vendor/three.module.min.js";
import { studio } from "../js/studio.js";
const {
  canvas,
  renderer,
  world,
  camera,
  cup,
  liquid,
  beans,
  particles,
  noise,
  key,
  rim,
  obj,
  gold,
  rand,
} = studio();
renderer.setSize(960, 960);
const plinth = new T.Mesh(
  new T.CylinderGeometry(1.83, 1.86, 1.7, 96),
  new T.MeshStandardMaterial({
    color: 0x211916,
    bumpMap: noise,
    bumpScale: 0.04,
  }),
);
plinth.position.y = -1.75;
cup.add(plinth);
const contact = document.createElement("canvas");
contact.width = contact.height = 128;
const pen = contact.getContext("2d"),
  shadeMap = pen.createRadialGradient(64, 64, 8, 64, 64, 64);
shadeMap.addColorStop(0, "#000");
shadeMap.addColorStop(0.48, "#000d");
shadeMap.addColorStop(1, "#0000");
pen.fillStyle = shadeMap;
pen.fillRect(0, 0, 128, 128);
const shadow = new T.Mesh(
  new T.PlaneGeometry(2.9, 2.9),
  new T.MeshBasicMaterial({
    map: new T.CanvasTexture(contact),
    transparent: true,
    depthWrite: false,
  }),
);
shadow.rotation.x = -Math.PI / 2;
shadow.position.y = -0.897;
cup.add(shadow);
const trim = new T.Mesh(new T.TorusGeometry(1.83, 0.011, 10, 100), gold);
trim.position.y = -0.97;
trim.rotation.x = 1.5708;
cup.add(trim);
const flow = new T.Mesh(
  new T.CylinderGeometry(0.056, 0.025, 4, 18),
  new T.MeshStandardMaterial({ color: 0xaf5113, roughness: 0.17 }),
);
flow.position.set(-0.15, 2, 0);
cup.add(flow);
const glow = new T.DirectionalLight(0xffba71, 3);
glow.position.set(3, 1, 1);
world.add(glow);
const out = document.createElement("canvas"),
  ctx = out.getContext("2d"),
  dust = Array.from({ length: 650 }, () => [rand(), rand(), rand()]);
document.body.append(out);
const smooth = (v, a, b) => {
  let x = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return x * x * (3 - 2 * x);
};
let last;
function render(n) {
  const t = n / 180,
    shrink = smooth(n, 57, 89),
    rise = smooth(n, 78, 103),
    end = smooth(n, 127, 178),
    pour = smooth(n, 93, 102) * (1 - smooth(n, 129, 138));
  camera.position.set(0, 0, 6.2 - 1.6 * smooth(n, 1, 53) + 2.7 * end);
  camera.lookAt(0, 0, 0);
  key.intensity = 2 + smooth(n, 1, 42) * 1.6;
  rim.intensity = 7;
  beans.count = 15;
  for (let i = 0; i < 15; i++) {
    const a = i * 2.4 + t * 2,
      r = i === 0 ? 0 : 1.28 + i * 0.087;
    obj.position.set(
      r * Math.cos(a),
      r * Math.sin(a) + 0.12 * Math.sin(t * 7 + i),
      i ? Math.sin(i * 4) * 0.64 : 0,
    );
    obj.rotation.set(
      0.23 * Math.cos(i + t * 6),
      i * 0.7 - 0.3 + t * 1.7 + shrink * 2,
      i * 0.92 - 0.62 + t * 2,
    );
    obj.scale.setScalar(
      (i === 0 ? 1.12 : i === 1 ? 0.42 : 0.12 + (i % 4) * 0.057) * (1 - shrink),
    );
    obj.updateMatrix();
    beans.setMatrixAt(i, obj.matrix);
  }
  beans.visible = n < 90;
  beans.instanceMatrix.needsUpdate = true;
  cup.visible = rise > 0;
  cup.position.set(-0.17, -3.9 * (1 - rise) - 0.27 + 0.32 * end, 0);
  cup.rotation.set(0.49 - 0.19 * end, -0.38 + 0.55 * end, 0);
  liquid.position.y = -0.35 + 1.03 * smooth(n, 94, 136);
  liquid.rotation.z = t * 6;
  liquid.scale.setScalar(0.79 + 0.21 * smooth(n, 94, 136));
  flow.position.y = liquid.position.y + 1.96;
  flow.position.x = -0.15 + 0.045 * Math.sin(n * 0.53);
  flow.scale.set(pour, 1, pour);
  flow.visible = pour > 0;
  particles.rotation.set(t * 0.6, t * 2, t * 2);
  const grind = smooth(n, 46, 84) * (1 - smooth(n, 83, 104));
  particles.material.size = 0.009 + 0.06 * grind;
  particles.material.color.set(grind > 0.18 ? 0xaf612c : 0xffb765);
  particles.scale.setScalar(1 - grind * 0.67);
  renderer.render(world, camera);
}
window.frame = (n, format) => {
  if (last !== n) {
    render(n);
    last = n;
  }
  const mobile = format === "mobile",
    w = (out.width = mobile ? 720 : 1600),
    h = (out.height = mobile ? 1280 : 960),
    cx = w * (mobile ? 0.5 : 0.704),
    cy = h * (mobile ? 0.63 : 0.51),
    size = mobile ? 756 : 960;
  const bg = ctx.createRadialGradient(
    cx + size * 0.08,
    cy - size * 0.18,
    0,
    cx,
    cy,
    size * 0.69,
  );
  bg.addColorStop(0, "#995021");
  bg.addColorStop(0.48, "#45210f");
  bg.addColorStop(1, "#0d0907");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  for (const [x, y, z] of dust) {
    ctx.fillStyle = "rgba(255,195,110," + (0.06 + z * 0.5) + ")";
    ctx.fillRect(x * w, ((1 + y - n * 0.0008 * z) % 1) * h, z * 2, z * 2);
  }
  ctx.drawImage(canvas, cx - size / 2, cy - size / 2, size, size);
  if (n > 127) {
    ctx.save();
    ctx.filter = "blur(8px)";
    for (let j = 0; j < 18; j++) {
      ctx.beginPath();
      for (let i = 0; i < 100; i++) {
        const u = i / 100;
        ctx.lineTo(
          cx +
            size *
              (0.06 * Math.sin(u * 6 + n * 0.04 + j * 0.09) + 0.008 * j - 0.1),
          cy - size * (0.14 + u * 0.32),
        );
      }
      ctx.strokeStyle = "rgba(255,232,200," + 0.025 * smooth(n, 127, 155) + ")";
      ctx.lineWidth = 6;
      ctx.stroke();
    }
    ctx.restore();
  }
  const shade = ctx.createLinearGradient(
    0,
    cy - size * 0.5,
    0,
    cy + size * 0.5,
  );
  shade.addColorStop(0, "#0d0907");
  shade.addColorStop(0.16, "#0d090700");
  shade.addColorStop(0.78, "#0d090700");
  shade.addColorStop(1, "#0d0907");
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, w, h);
  return out.toDataURL("image/webp", mobile ? 0.8 : 0.86);
};
const range = document.querySelector("input"),
  select = document.querySelector("select"),
  label = document.querySelector("output");
const name = (i) => "frame_" + String(i).padStart(4, "0") + ".webp";
function preview() {
  label.value = range.value;
  return window.frame(+range.value, select.value);
}
range.oninput = select.onchange = preview;
preview();
document.querySelector("#save").onclick = () => {
  const a = document.createElement("a");
  a.href = preview();
  a.download = name(range.value);
  a.click();
};
document.querySelector("#all").onclick = async () => {
  if (!window.showDirectoryPicker)
    return alert("Folder export requires desktop Chrome or Edge on localhost.");
  const dir = await showDirectoryPicker({ mode: "readwrite" });
  for (let i = 1; i <= 180; i++) {
    range.value = i;
    const blob = await (await fetch(preview())).blob(),
      file = await dir.getFileHandle(name(i), { create: true }),
      writer = await file.createWritable();
    await writer.write(blob);
    await writer.close();
  }
  label.value = "Done";
};
