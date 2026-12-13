import * as T from "../assets/vendor/three.module.min.js";
export function studio() {
  let seed = 53;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const canvas = document.createElement("canvas"),
    context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return;
  const renderer = new T.WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  });
  const world = new T.Scene(),
    camera = new T.PerspectiveCamera(36, 1, 0.05, 60),
    cup = new T.Group();
  world.add(cup, new T.HemisphereLight(0xffebdc, 0x643821, 1.4));
  const key = new T.DirectionalLight(0xffe0bb, 3),
    rim = new T.DirectionalLight(0xffa041, 5);
  key.position.set(-3, 5, 3);
  rim.position.set(3, 3, -2);
  world.add(key, rim);
  function texture(coffee) {
    const c = document.createElement("canvas");
    c.width = c.height = 512;
    const ctx = c.getContext("2d"),
      pixels = ctx.createImageData(512, 512);
    for (let i = 0; i < 512 * 512; i++) {
      const x = (i % 512) - 256,
        y = Math.floor(i / 512) - 256,
        r = Math.hypot(x, y) / 256;
      let v = rand();
      if (coffee) {
        const a = Math.atan2(y, x) + r * 9;
        const foam = Math.sin(
          32 * r + 3 * Math.sin(a) + Math.cos(4 * a) + v * 0.65,
        );
        v = Math.min(
          1,
          0.08 +
            Math.pow(r, 5) * 0.7 +
            0.38 * (0.5 + 0.5 * foam) ** 3 +
            v * 0.1,
        );
      }
      pixels.data.set(
        coffee
          ? [85 + 165 * v, 24 + 146 * v, 5 + 72 * v, 255]
          : [140 + 110 * v, 128 + 100 * v, 115 + 98 * v, 255],
        4 * i,
      );
    }
    ctx.putImageData(pixels, 0, 0);
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    return t;
  }
  const noise = texture(false),
    crema = texture(true);
  const ceramic = new T.MeshStandardMaterial({
    color: 0x221b17,
    roughness: 0.27,
    bumpMap: noise,
    bumpScale: 0.006,
  });
  const gold = new T.MeshStandardMaterial({
    color: 0xffc471,
    metalness: 0.47,
    roughness: 0.25,
  });
  function piece(g, m) {
    const o = new T.Mesh(g, m);
    cup.add(o);
    return o;
  }
  const outline = [
    [0.001, -0.9],
    [0.58, -0.9],
    [0.65, -0.87],
    [0.68, -0.8],
    [0.7, -0.75],
    [0.9, -0.62],
    [1.04, -0.38],
    [1.15, -0.02],
    [1.21, 0.39],
    [1.23, 0.76],
    [1.22, 0.8],
    [1.16, 0.8],
    [1.14, 0.74],
    [1.1, 0.1],
    [0.85, -0.46],
    [0.001, -0.52],
  ];
  piece(
    new T.LatheGeometry(
      outline.map((p) => new T.Vector2(...p)),
      96,
    ),
    ceramic,
  );
  const handle = piece(new T.TorusGeometry(0.51, 0.105, 18, 64), ceramic);
  handle.position.set(1.38, 0.04, 0);
  handle.scale.y = 1.02;
  for (const [r, y] of [
    [1.196, 0.8],
    [0.64, -0.86],
    [1.21, 0.65],
  ]) {
    const ring = piece(new T.TorusGeometry(r, 0.018, 12, 96), gold);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = y;
  }
  const liquid = piece(
    new T.CircleGeometry(1.155, 96),
    new T.MeshStandardMaterial({ map: crema, roughness: 0.26 }),
  );
  liquid.rotation.x = -Math.PI / 2;
  liquid.position.y = 0.68;
  const bean = new T.SphereGeometry(1, 62, 40),
    pos = bean.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      y = pos.getY(i),
      z = pos.getZ(i),
      d = x + 0.085 * Math.sin(y * 4);
    pos.setXYZ(
      i,
      x * 0.7,
      y,
      z * 0.56 -
        Math.max(0, z) * 0.34 * Math.exp(-110 * d * d) +
        0.014 * Math.sin(x * 22) * Math.sin(y * 17),
    );
  }
  bean.computeVertexNormals();
  const roast = new T.MeshStandardMaterial({
    color: 0x643018,
    map: noise,
    bumpMap: noise,
    bumpScale: 0.021,
    roughness: 0.47,
  });
  const beans = new T.InstancedMesh(bean, roast, 15),
    obj = new T.Object3D();
  beans.frustumCulled = false;
  world.add(beans);
  const dust = new T.BufferGeometry(),
    coords = Float32Array.from({ length: 2700 }, () => rand() * 8 - 4);
  dust.setAttribute("position", new T.BufferAttribute(coords, 3));
  const particles = new T.Points(
    dust,
    new T.PointsMaterial({
      color: 0xffbf77,
      size: 0.012,
      opacity: 0.48,
      transparent: true,
      depthWrite: false,
    }),
  );
  world.add(particles);
  return {
    canvas,
    renderer,
    world,
    camera,
    cup,
    liquid,
    beans,
    particles,
    noise,
    crema,
    roast,
    key,
    rim,
    obj,
    gold,
    rand,
  };
}
