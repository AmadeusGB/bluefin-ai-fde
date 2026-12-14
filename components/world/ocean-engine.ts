import * as T from 'three';
import { sculpture, wake } from './sculptures';
import type { OceanKind } from './tidal-scene';

export function mountOcean(
  host: HTMLElement,
  kind: OceanKind,
  onFailure: () => void,
) {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('webgl2', {
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  });
  if (!context) return null;
  const renderer = new T.WebGLRenderer({
    canvas,
    context,
    antialias: true,
    alpha: true,
  });
  renderer.setClearColor(0x050c18, 0);
  const sea = new T.Scene();
  const camera = new T.PerspectiveCamera(31, 1, 0.1, 48);
  const fish = kind === 'marlin';
  const subject = sculpture(kind),
    current = wake(fish);
  sea.add(current.object, subject.object);
  const stage =
    host.closest<HTMLElement>(
      '.bf-hero,.page-heading,.bf-page-intro,.offer-overview,.library-intro',
    ) ?? host;
  let t = 0,
    frame = 0,
    last = 0,
    active = false,
    paused = false,
    disposed = false;
  let dx = 0,
    dy = 0,
    ax = 0,
    ay = 0,
    angle = 0,
    turn = 0,
    depth = 0,
    scroll = 0;
  let start = 0,
    origin = 0,
    drag = -1,
    moved = false;
  const cap = (n: number) => Math.max(-1, Math.min(1, n));
  let coarse = false;
  let spinAt = -1,
    spinStart = 0;
  function size() {
    const width = host.clientWidth,
      height = host.clientHeight;
    if (!width || !height) return;
    coarse = matchMedia('(pointer:coarse)').matches;
    camera.aspect = width / height;
    const visible = fish
      ? Math.max(3.54, 6.52 / camera.aspect)
      : Math.max(4.75, 5.36 / camera.aspect);
    camera.position.z =
      visible / (2 * Math.tan(T.MathUtils.degToRad(camera.fov / 2)));
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(
      Math.min(
        devicePixelRatio,
        coarse ? 1.38 : 1.7,
        Math.sqrt(1280000 / (width * height)),
      ),
    );
    renderer.setSize(width, height, false);
    if (paused) paint();
  }
  function paint() {
    const g = subject.object;
    g.rotation.order = 'ZXY';
    g.rotation.y =
      (fish ? -0.31 : 0.14) +
      angle +
      ax * (fish ? 0.5 : 0.66) +
      0.155 * Math.sin(0.82 * t) +
      depth * 0.51;
    g.rotation.x =
      (kind === 'pages' ? 0.41 : fish ? 0.09 : 0.18) +
      ay * 0.28 +
      0.078 * Math.cos(0.97 * t);
    g.rotation.z =
      (fish ? 0.294 : kind === 'pages' ? -0.11 : 0.085) +
      Math.sin(t * 0.76) * 0.077 -
      ay * 0.094;
    g.position.y = 0.094 * Math.sin(t * 1.32) + depth * 0.54;
    g.position.x = fish ? 0.103 * Math.sin(t * 0.86) + ax * 0.14 : 0;
    current.object.position.x = -0.125 * ax;
    current.object.position.y = -0.135 * ay - depth * 0.36;
    camera.position.x = ax * 0.053;
    subject.tick(t);
    current.tick(t);
    renderer.render(sea, camera);
  }
  function render(now: number) {
    frame = 0;
    if (!active || paused || disposed || document.hidden) return;
    const dt = last === 0 ? 1 / 60 : (now - last) * 0.001;
    if (last === 0 || dt >= 1 / (coarse ? 30 : 60) - 0.001) {
      last = now;
      const step = Math.min(0.08, dt);
      const smooth = 1 - Math.exp(-step * 6);
      t += step;
      ax += (dx - ax) * smooth;
      ay += (dy - ay) * smooth;
      if (spinAt >= 0) {
        const travel = Math.min(1, (t - spinAt) / 1.75);
        angle =
          spinStart +
          (turn - spinStart) * (0.5 - 0.5 * Math.cos(Math.PI * travel));
        if (travel === 1) spinAt = -1;
      } else angle += (turn - angle) * (drag === -1 ? smooth : 0.52);
      depth += (scroll - depth) * smooth;
      paint();
    }
    frame = requestAnimationFrame(render);
  }
  function schedule() {
    if (active && !paused && !document.hidden && !disposed) {
      if (!frame) {
        last = 0;
        frame = requestAnimationFrame(render);
      }
    } else {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }
  function spin() {
    if (!paused && spinAt < 0) {
      spinAt = t;
      spinStart = angle;
      turn = angle + Math.PI * 2;
    }
  }
  function down(e: PointerEvent) {
    if (paused || !e.isPrimary || e.button !== 0) return;
    spinAt = -1;
    turn = angle;
    drag = e.pointerId;
    host.setPointerCapture(drag);
    start = e.clientX;
    origin = turn;
    moved = false;
  }
  function move(e: PointerEvent) {
    if (paused) return;
    if (drag === e.pointerId) {
      const diff = e.clientX - start;
      if (Math.abs(diff) > 4) moved = true;
      turn = origin + (diff * 5.8) / host.clientWidth;
      return;
    }
    if (e.pointerType === 'touch' || drag !== -1) return;
    const r = stage.getBoundingClientRect();
    dx = cap(((e.clientX - r.left) / r.width) * 2 - 1);
    dy = cap(((e.clientY - r.top) / r.height) * 2 - 1);
  }
  function up(e: PointerEvent) {
    if (drag !== e.pointerId) return;
    drag = -1;
    if (e.type === 'pointerup' && !moved) spin();
    else turn = Math.round(turn / (Math.PI * 2)) * (Math.PI * 2);
    reset();
  }
  function reset() {
    dx = dy = 0;
  }
  function progress() {
    if (active && !paused)
      scroll = cap(
        -stage.getBoundingClientRect().top / Math.max(stage.clientHeight, 1),
      );
    scroll = Math.max(0, scroll);
  }
  const visible = new IntersectionObserver(([entry]) => {
    active = entry.isIntersecting;
    progress();
    schedule();
  });
  const resized = new ResizeObserver(size);
  const listeners = new AbortController();
  const options = { signal: listeners.signal, passive: true };
  function cleanup() {
    disposed = true;
    schedule();
    listeners.abort();
    visible.disconnect();
    resized.disconnect();
    const materials = new Set<T.Material>(),
      geometries = new Set<T.BufferGeometry>();
    sea.traverse((item) => {
      if (
        item instanceof T.Mesh ||
        item instanceof T.Line ||
        item instanceof T.Points
      ) {
        geometries.add(item.geometry);
        for (const m of [item.material].flat()) materials.add(m);
        if (item instanceof T.InstancedMesh) item.dispose();
      }
    });
    for (const g of geometries) g.dispose();
    for (const m of materials) m.dispose();
    renderer.dispose();
    canvas.remove();
    if (!context?.isContextLost()) renderer.forceContextLoss();
  }
  try {
    size();
    paint();
    host.appendChild(canvas);
    canvas.addEventListener('webglcontextlost', onFailure, options);
    host.addEventListener('pointerdown', down, options);
    host.addEventListener('pointerup', up, options);
    host.addEventListener('pointercancel', up, options);
    host.addEventListener('lostpointercapture', up, options);
    stage.addEventListener('pointermove', move, options);
    stage.addEventListener('pointerleave', reset, options);
    window.addEventListener('scroll', progress, options);
    document.addEventListener('visibilitychange', schedule, options);
    visible.observe(host);
    resized.observe(host);
  } catch (error) {
    cleanup();
    throw error;
  }
  return {
    spin,
    cleanup,
    pause(stop: boolean) {
      paused = stop;
      if (!stop) progress();
      schedule();
    },
  };
}
