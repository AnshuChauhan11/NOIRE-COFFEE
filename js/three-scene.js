import * as T from "../assets/vendor/three.module.min.js";
import { studio } from "./studio.js";
export function scene(motion, host) {
  const model = studio();
  if (!model) return;
  const {
    canvas,
    world,
    camera,
    renderer,
    beans,
    cup,
    particles,
    liquid,
    obj,
    noise,
    crema,
  } = model;
  const box = host.parentElement,
    bean = box.classList.contains("bean"),
    button = document.querySelector("#view"),
    hint = document.querySelector("#hint");
  let angle = 0,
    drag,
    frame,
    active = false,
    visible = true,
    live = true,
    x = 0,
    y = 0,
    t = 0,
    previous = 0;
  host.append(canvas);
  host.tabIndex = 0;
  button.hidden = false;
  const shadow = new T.Mesh(
    new T.PlaneGeometry(3.6, 0.6),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader:
        "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader:
        "varying vec2 v;void main(){gl_FragColor=vec4(0.,0.,0.,.57*(1.-smoothstep(0.,.5,length(v-.5))));}",
    }),
  );
  shadow.position.y = -1.6;
  world.add(shadow);
  function paint(now) {
    t += Math.min(0.045, (now - previous) / 1000);
    previous = now;
    camera.position.lerp(
      new T.Vector3(x * 0.42, y * 0.3, 6.6 / Math.min(1, camera.aspect)),
      0.09,
    );
    camera.lookAt(0, 0, 0);
    cup.visible = !bean;
    cup.rotation.set(
      0.48 + 0.08 * y,
      angle + 0.22 * x + 0.2 * Math.sin(t * 0.42),
      -0.12,
    );
    cup.position.set(-0.12, 0.05 * Math.sin(t), 0);
    liquid.rotation.z = t * 0.045;
    for (let i = 0; i < beans.count; i++) {
      const a = (i * 6.283) / beans.count + t * 0.035,
        r = 1.96 + 0.09 * Math.cos(i + t);
      obj.position.set(Math.cos(a) * r, Math.sin(a) * r, Math.sin(i) * 0.55);
      obj.rotation.set(i + 0.22 * t, i + 0.3 * t, a);
      obj.scale.setScalar(0.1 + 0.03 * (i % 4));
      if (bean && !i) {
        obj.position.set(0, 0, 0);
        obj.rotation.set(0.25, angle + 0.42 * Math.sin(t * 0.5), -0.48);
        obj.scale.setScalar(1.32);
      }
      obj.updateMatrix();
      beans.setMatrixAt(i, obj.matrix);
    }
    beans.instanceMatrix.needsUpdate = true;
    particles.rotation.y = t * 0.03;
    renderer.render(world, camera);
    if (motion && active) frame = requestAnimationFrame(paint);
  }
  function refresh() {
    cancelAnimationFrame(frame);
    active = live && visible && !document.hidden;
    if (active) paint(performance.now());
  }
  function resize() {
    const w = host.clientWidth,
      h = host.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, w < 620 ? 1.2 : 1.5));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = 6.6 / Math.min(1, camera.aspect);
    camera.updateProjectionMatrix();
    beans.count = w < 600 ? 9 : 15;
    particles.geometry.setDrawRange(0, w < 600 ? 250 : 900);
    refresh();
  }
  function switchMode() {
    box.classList.toggle("live", live);
    button.setAttribute("aria-pressed", live);
    button.querySelector("span").textContent = live
      ? "Show photograph"
      : "View in 3D";
    hint.hidden = !live;
    host.tabIndex = live ? 0 : -1;
    refresh();
  }
  button.onclick = () => {
    live = !live;
    switchMode();
  };
  canvas.onpointerdown = (e) => {
    drag = e.clientX;
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onlostpointercapture = () => (drag = undefined);
  canvas.onpointermove = (e) => {
    if (drag !== undefined) {
      angle += (e.clientX - drag) * 0.014;
      drag = e.clientX;
      if (!motion) refresh();
    } else if (motion && e.pointerType === "mouse") {
      x = (e.offsetX / host.clientWidth) * 2 - 1;
      y = (e.offsetY / host.clientHeight) * 2 - 1;
    }
  };
  host.onkeydown = (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      angle += e.key === "ArrowRight" ? 0.3 : -0.3;
      refresh();
    }
  };
  const resizeObserver = new ResizeObserver(resize),
    observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
  observer.observe(host);
  resizeObserver.observe(host);
  document.addEventListener("visibilitychange", refresh);
  canvas.onwebglcontextlost = () => {
    live = false;
    switchMode();
    button.hidden = true;
  };
  addEventListener("pagehide", (e) => {
    if (e.persisted) return;
    active = false;
    cancelAnimationFrame(frame);
    resizeObserver.disconnect();
    observer.disconnect();
    world.traverse((o) => {
      o.geometry?.dispose();
      o.material?.dispose();
      if (o.isInstancedMesh) o.dispose();
    });
    noise.dispose();
    crema.dispose();
    renderer.dispose();
  });
  resize();
  switchMode();
}
