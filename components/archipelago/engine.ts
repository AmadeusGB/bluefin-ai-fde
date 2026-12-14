import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { blueMarlin } from '../world/marlin';
import { shore, scenery } from './reef';
import { buildLearning } from './landmarks';
import { buildBusiness } from './business';
import { water } from './water';

const { sin, cos, PI, max, min } = Math;
const limit = (v: number, a: number, b: number) => max(a, min(v, b));
type Navigation = {
  visit: (id: number) => void;
  near: (id: number) => void;
  failed: () => void;
};
// Reuse the original skinned marlin. Batch all fins, rays and eyes by shader while
// they share the same local coordinates and phase of the swimming cycle.
function guide() {
  const fish = blueMarlin();
  const materials = new Map<T.Material, T.BufferGeometry[]>();
  for (const child of fish.object.children) {
    const mesh = child as T.Mesh<T.BufferGeometry, T.Material>;
    const list = materials.get(mesh.material) ?? [],
      g = mesh.geometry;
    const clean = g.index ? g.toNonIndexed() : g;
    if (g !== clean) g.dispose();
    clean.deleteAttribute('uv');
    list.push(clean);
    materials.set(mesh.material, list);
  }
  fish.object.clear();
  for (const [material, parts] of materials) {
    fish.object.add(new T.Mesh(mergeGeometries(parts), material));
    parts.forEach((g) => g.dispose());
  }
  return fish;
}

export function mountIslands(
  host: HTMLElement,
  labels: HTMLElement[],
  nav: Navigation,
) {
  const beacons = Array.from(
    host.parentElement!.querySelectorAll<HTMLElement>('.isle-beacon'),
  );
  const stations = [
    [
      [-1.69, 2.23, 0.96],
      [0, 3.98, 0.08],
      [1.85, 1.49, 1.54],
    ],
    [
      [-1.81, 2.2, 0.45],
      [0.0, 3.62, -0.28],
      [1.76, 0.97, 1.23],
    ],
    [
      [-1.75, 1.58, 1.43],
      [0, 3.29, 0.17],
      [1.77, 0.8, 1.5],
    ],
    [
      [-1.88, 1.95, 0.5],
      [0, 3.98, 0],
      [1.91, 1.35, 1.02],
    ],
  ];
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl2', {
    alpha: false,
    antialias: true,
    powerPreference: 'high-performance',
  });
  if (!gl) return null;
  const renderer = new T.WebGLRenderer({
    canvas,
    context: gl,
    antialias: true,
    alpha: false,
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(36, 1, 0.12, 155);
  scene.background = new T.Color(0x114571);
  const fog = new T.Fog(0x377cbe, 35, 59);
  scene.fog = fog;
  const sun = new T.DirectionalLight(0xffebcc, 2.13);
  sun.position.set(-14, 23, 11);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, {
    left: -16,
    right: 16,
    top: 16,
    bottom: -16,
    near: 3,
    far: 64,
  });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.normalBias = 0.025;
  sun.shadow.bias = -0.00032;
  sun.shadow.radius = 2;
  const rim = new T.DirectionalLight(0x76caff, 1.25);
  rim.position.set(2, 4, -6);
  scene.add(new T.HemisphereLight(0xfff6ff, 0x7398ff, 1.32), sun, rim);
  const coasts = labels.map(() => new T.Vector3());
  const sea = water(scene, coasts),
    animateEnvironment = scenery(scene);
  const islands = labels.map((_, i) => {
    const group = new T.Group(),
      body = new T.Group();
    group.add(body);
    scene.add(group);
    const cue = shore(group, i);
    body.rotation.y = i % 2 ? -0.22 : 0.22;
    const animate = i < 2 ? buildLearning(i, body) : buildBusiness(i, body);
    group.traverse((o) => {
      if (o instanceof T.Mesh && o !== cue) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
    return { group, body, animate, cue };
  });
  const fish = guide();
  scene.add(fish.object);
  const wakes = new Float32Array(86 * 3),
    tailGeometry = new T.BufferGeometry();
  tailGeometry.setAttribute('position', new T.BufferAttribute(wakes, 3));
  const trail = new T.Points(
    tailGeometry,
    new T.PointsMaterial({
      size: 0.083,
      color: 0x87faff,
      opacity: 0.74,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
  );
  trail.frustumCulled = false;
  scene.add(trail);
  const target = new T.Vector3(),
    boat = new T.Vector3(),
    temp = new T.Vector3(),
    dest = new T.Vector3(),
    look = new T.Vector3(),
    dir = new T.Vector3(),
    pos = new T.Vector3();
  const ray = new T.Raycaster(),
    plane = new T.Plane(new T.Vector3(0, 1, 0), 0.78);
  const ptr = new T.Vector2(),
    keys = new Set<string>();
  let disposed = false,
    frame = 0,
    start = 0,
    t = 0,
    dirty = true,
    paused = false;
  let w = 0,
    h = 0,
    portrait = false,
    id = -1,
    hover = -1,
    near = -1,
    read = false,
    step = 0,
    follow = false;
  let angle = 0,
    tilt = 0,
    yaw = 0,
    pitch = 0,
    zoom = 1,
    travel = 0,
    dist = 26,
    elevation = 0.63;
  let stickX = 0,
    stickY = 0,
    auto = true,
    heading = 0,
    move = 0,
    offsetX = 0,
    offsetY = 0,
    hoverX = 0,
    hoverY = 0;
  const input = new AbortController(),
    options = { signal: input.signal };
  document.addEventListener(
    'visibilitychange',
    () => {
      if (document.hidden) {
        keys.clear();
        steer(0, 0);
      }
    },
    options,
  );
  const onLost = (e: Event) => {
    e.preventDefault();
    if (!disposed) nav.failed();
  };
  canvas.addEventListener('webglcontextlost', onLost, options);
  host.appendChild(canvas);
  function nearest(n: number) {
    if (n !== near) {
      near = n;
      nav.near(n);
    }
  }
  function size() {
    w = max(1, host.clientWidth);
    h = max(1, host.clientHeight);
    portrait = w / h < 0.94;
    renderer.setPixelRatio(
      min(
        devicePixelRatio,
        w * h > 2050000 ? 1 : 1.55,
        Math.sqrt(2340000 / (w * h)),
      ),
    );
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // The same four harbours spread further apart in depth on a portrait screen.
    for (const [i, c] of coasts.entries()) {
      const rear = i < 2,
        s = i % 2 === 0 ? -1 : 1;
      const spread = limit((w / h - 0.94) / 0.96, 0, 0.85);
      c.set(
        s * (rear ? 4.4 + spread * 0.54 : 3.56 + spread * 6.15),
        rear ? 1.06 : 0.91,
        rear ? -(portrait ? 7.28 : 5.58) : portrait ? 7.27 : 4.62,
      );
      islands[i].group.position.set(c.x, 0, c.z);
    }
    dirty = true;
  }
  const resize = new ResizeObserver(size);
  resize.observe(host);
  size();
  function setHover(n: number) {
    if (hover === n) return;
    hover = n;
    dirty = true;
    canvas.style.cursor = n >= 0 ? 'pointer' : 'grab';
    labels.forEach((el, i) => el.toggleAttribute('data-lit', n === i));
  }
  function navigate(n: number, reading = false) {
    const different = id !== n || read !== reading;
    id = n;
    read = reading;
    setHover(-1);
    nearest(-1);
    keys.clear();
    if (different) {
      angle = tilt = 0;
      zoom = 1;
      step = 0;
      follow = false;
      auto = true;
      stickX = stickY = 0;
    }
    dirty = true;
  }
  function center() {
    angle = 0;
    tilt = 0;
    zoom = 1;
    follow = false;
    auto = true;
    keys.clear();
    dirty = true;
  }
  function steer(x: number, y: number) {
    stickX = x;
    stickY = y;
    dirty = true;
  }
  function pick(x: number, y: number, click = false) {
    if (id !== -1) return -1;
    ptr.set((x / w) * 2 - 1, 1 - (y / h) * 2);
    ray.setFromCamera(ptr, camera);
    let found = -1,
      best = Infinity;
    islands.forEach(({ group }, i) => {
      temp.copy(group.position);
      temp.y = 1.03;
      const d = ray.ray.distanceSqToPoint(temp);
      if (d < (3.35 * group.scale.x) ** 2 && d < best) {
        best = d;
        found = i;
      }
    });
    if (click) {
      if (found >= 0) nav.visit(found);
      else if (ray.ray.intersectPlane(plane, dest)) {
        auto = false;
        follow = true;
        nearest(-1);
        dest.x = limit(dest.x, -11.2, 11.2);
        dest.z = limit(dest.z, -10, 10);
        dest.y = 0;
        dirty = true;
      }
    }
    return found;
  }
  let drag = -1,
    px = 0,
    py = 0,
    a0 = 0,
    p0 = 0,
    moved = false;
  canvas.addEventListener(
    'pointerdown',
    (e) => {
      if (e.button !== 0 || drag !== -1) return;
      px = e.clientX;
      py = e.clientY;
      a0 = angle;
      p0 = tilt;
      moved = false;
      drag = e.pointerId;
      canvas.setPointerCapture(drag);
    },
    options,
  );
  canvas.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerId === drag) {
        const dx = e.clientX - px,
          dy = e.clientY - py;
        if (Math.hypot(dx, dy) > 5) moved = true;
        if (moved) {
          angle = a0 - (dx * (id < 0 ? 1.25 : 4.9)) / w;
          tilt = limit(p0 + (dy * 1.18) / h, -0.24, 0.38);
          setHover(-1);
          dirty = true;
        }
      } else if (drag === -1 && e.pointerType === 'mouse') {
        hoverX = e.clientX / w - 0.5;
        hoverY = e.clientY / h - 0.5;
        setHover(pick(e.clientX, e.clientY));
      }
    },
    options,
  );
  canvas.addEventListener(
    'pointerup',
    (e) => {
      if (drag !== e.pointerId) return;
      drag = -1;
      if (!moved) pick(e.clientX, e.clientY, true);
    },
    options,
  );
  canvas.addEventListener(
    'lostpointercapture',
    () => {
      drag = -1;
    },
    options,
  );
  canvas.addEventListener(
    'pointerleave',
    () => {
      setHover(-1);
      hoverX = hoverY = 0;
    },
    options,
  );
  function magnify(f: number) {
    zoom = limit(zoom * f, 0.69, 1.32);
    dirty = true;
  }
  canvas.addEventListener(
    'wheel',
    (e) => {
      if (e.ctrlKey || e.metaKey || read) return;
      e.preventDefault();
      magnify(Math.exp(limit(e.deltaY, -100, 100) * 0.00135));
    },
    { passive: false, signal: input.signal },
  );
  const motionKeys = [
    'KeyW',
    'KeyA',
    'KeyS',
    'KeyD',
    'ArrowLeft',
    'ArrowRight',
    'ArrowUp',
    'ArrowDown',
  ];
  window.addEventListener(
    'keydown',
    (e) => {
      if (
        read ||
        e.altKey ||
        e.metaKey ||
        e.ctrlKey ||
        document.querySelector('dialog[open]') ||
        (e.target instanceof Element &&
          e.target.closest('input,textarea,select,[contenteditable=true]'))
      )
        return;
      if (motionKeys.includes(e.code)) {
        e.preventDefault();
        keys.add(e.code);
        dirty = true;
      } else if (
        e.code === 'Enter' &&
        near !== -1 &&
        !(e.target instanceof Element && e.target.closest('button,a'))
      ) {
        e.preventDefault();
        nav.visit(near);
      } else if (/^Digit[1-4]$/.test(e.code))
        nav.visit(Number(e.code.slice(-1)) - 1);
    },
    options,
  );
  window.addEventListener('keyup', (e) => keys.delete(e.code), options);
  window.addEventListener(
    'blur',
    () => {
      keys.clear();
      drag = -1;
      steer(0, 0);
    },
    options,
  );
  const key = (a: string, b: string) => Number(keys.has(a) || keys.has(b));
  function swim(dt: number, k: number, snap: boolean) {
    const dx = key('KeyD', 'ArrowRight') - key('KeyA', 'ArrowLeft') + stickX;
    const dz = key('KeyS', 'ArrowDown') - key('KeyW', 'ArrowUp') + stickY;
    const manual = Math.hypot(dx, dz);
    if (manual > 0.04 && id === -1) {
      auto = false;
      follow = false;
      dir.set(dx, 0, dz).normalize().applyAxisAngle(T.Object3D.DEFAULT_UP, yaw);
      boat.addScaledVector(dir, dt * 6.15);
    } else {
      if (id !== -1) {
        const c = coasts[id];
        dest.set(c.x - 0.53, c.y * 0.23, c.z + 4.16 * c.y);
      } else if (auto) {
        dest.set(
          (portrait ? 0.85 : 1.32) * sin(t * 0.32),
          0,
          (portrait ? -0.93 : 0.5) + 0.38 * sin(0.5 * t),
        );
      }
      dir.copy(dest).sub(boat);
      if (id >= 0 || auto || follow) {
        if (snap) boat.copy(dest);
        else
          boat.addScaledVector(
            dir,
            min(k, (dt * 10) / max(0.06, dir.length())),
          );
      } else dir.set(0, 0, 0);
    }
    let closest = -1,
      best = Infinity;
    if (id < 0) {
      boat.x = limit(boat.x, -11.2, 11.2);
      boat.z = limit(boat.z, -10, 10);
      for (const [i, c] of coasts.entries()) {
        temp.set(boat.x - c.x, 0, boat.z - c.z);
        const d = temp.length() / c.y;
        if (d < 4.03) {
          temp.normalize();
          boat.x = c.x + temp.x * c.y * 4.03;
          boat.z = c.z + temp.z * c.y * 4.03;
        }
        if (d < best) {
          best = d;
          closest = i;
        }
      }
      nearest(best < 5.24 && !auto ? closest : -1);
    }
    const moving =
      manual > 0.04 || ((follow || !auto || id >= 0) && dir.lengthSq() > 0.018);
    const a =
      moving && dir.lengthSq() > 0.0001
        ? Math.atan2(-dir.z, dir.x)
        : yaw - 0.1 + sin(t * 0.7) * 0.22;
    const delta = a - heading;
    heading += k * Math.atan2(sin(delta), cos(delta));
    move += (Number(moving) - move) * k;
    const s = (id < 0 ? 0.9 : 0.43) * (portrait && id < 0 ? 0.8 : 1);
    fish.object.scale.setScalar(s);
    fish.object.position.set(
      boat.x,
      0.07 + sin(t * 2.1) * 0.16 + move * 0.19,
      boat.z,
    );
    fish.object.rotation.set(-0.14, heading, 0.12 + sin(t * 1.78) * 0.1, 'YXZ');
    fish.tick(t * 1.6);
    sea.marker.value.set(boat.x, boat.z, t * 0.72);
    for (let j = 0; j < wakes.length / 3; j++) {
      const p = (j / 86 + t * 0.75) % 1,
        d = (1.7 + p * (2.3 + move * 1.8)) * s;
      const spread = (j % 2 === 0 ? 1 : -1) * p * (0.38 + 0.31 * sin(j * 47));
      wakes[j * 3] = boat.x - cos(heading) * d + sin(heading) * spread;
      wakes[j * 3 + 1] = -0.26 - 0.5 * p + 0.16 * sin(j * 43.1 + t);
      wakes[j * 3 + 2] = boat.z + sin(heading) * d + cos(heading) * spread;
    }
    tailGeometry.attributes.position.needsUpdate = true;
  }
  function draw(now: number) {
    if (disposed) return;
    frame = requestAnimationFrame(draw);
    const dt = min(0.12, max(0, (now - start) / 1000));
    const manual = keys.size || stickX || stickY;
    const snap = !start || paused;
    if (!dirty && !manual && paused) return;
    if (!dirty && !manual && dt < (read ? 0.032 : 0.016)) return;
    start = now;
    dirty = false;
    if (!paused) t += dt;
    const k = snap ? 1 : 1 - Math.exp(-dt * 5.8);
    if (id >= 0 && manual) {
      angle +=
        (key('KeyD', 'ArrowRight') - key('KeyA', 'ArrowLeft')) * dt * 1.7;
      tilt = limit(
        tilt + (key('KeyS', 'ArrowDown') - key('KeyW', 'ArrowUp')) * dt * 0.64,
        -0.26,
        0.45,
      );
    }
    yaw += (angle + (paused ? 0 : hoverX * 0.042) - yaw) * k;
    pitch += (tilt + (paused ? 0 : hoverY * 0.03) - pitch) * k;
    swim(dt, k, snap);
    const route = id >= 0;
    const vertical = (w < 760 || w / h < 1.04) && h >= 540;
    const aspect = w / h;
    const lens = 2 * Math.tan((camera.fov * PI) / 360);
    const a = limit((aspect - 0.85) / 0.97, 0, 1);
    const gridDistance = max(
      (portrait ? 25.3 : 20.05) / lens,
      (17.3 + 7.05 * a) / aspect / lens,
    );
    let distance = gridDistance,
      basePitch = portrait ? 0.76 : 0.59,
      ox = 0,
      oy = 0;
    if (!portrait && h < 650) {
      distance *= 1.1;
      oy = 0.035;
    }
    if (portrait && h < 720) {
      distance *= 1.08;
      oy = 0.04;
    }
    target.set(0, 1.04, 0);
    if (route) {
      const c = coasts[id];
      target.set(c.x, 1.04, c.z);
      basePitch = 0.39 + 0.055 * step;
      const small = vertical && h < 701;
      const viewport = read
        ? vertical
          ? 0.265
          : 0.39
        : vertical
          ? small
            ? 0.381
            : 0.44
          : 0.59;
      const visibleHeight = vertical ? max(1, viewport * h) : h;
      const visibleWidth = vertical ? w : viewport * w;
      distance =
        (max((8.4 * h) / visibleHeight, (9.38 * w) / (aspect * visibleWidth)) *
          c.y) /
        lens;
      ox = vertical ? 0 : read ? -0.305 : -0.205;
      oy = vertical ? (read ? -0.291 : small ? -0.216 : -0.196) : 0.021;
      if (!read && !vertical) distance *= 0.99;
    } else if (!auto) {
      target.x = boat.x * 0.53;
      target.z = boat.z * 0.6;
      distance *= 0.83;
    }

    dist += (distance * zoom - dist) * k;
    elevation += (basePitch + pitch - elevation) * k;
    offsetX += (ox - offsetX) * k;
    offsetY += (oy - offsetY) * k;
    look.lerp(target, k);
    const az = yaw + (route ? (id % 2 ? 0.32 : -0.32) + step * 0.24 : 0);
    travel += (az - travel) * k;
    pos.set(
      dist * cos(elevation) * sin(travel),
      dist * sin(elevation),
      dist * cos(elevation) * cos(travel),
    );
    camera.position.copy(look).add(pos);
    camera.lookAt(look);
    camera.setViewOffset(w, h, -offsetX * w, -offsetY * h, w, h);
    camera.updateMatrixWorld();
    fog.near = dist + 7.5;
    fog.far = dist + 28;
    sea.docked.value = route ? id : -1;
    sea.time.value = t;
    sea.focus.value = id >= 0 ? id : hover >= 0 ? hover : near;
    animateEnvironment(t);
    islands.forEach(({ group, animate, cue }, i) => {
      const c = coasts[i],
        lit = id === i || (!route && (hover === i || near === i));
      const fade = route && i !== id ? 0.002 : 1;
      group.scale.setScalar(group.scale.x + (c.y * fade - group.scale.x) * k);
      group.visible = group.scale.x > 0.014;

      group.position.y +=
        ((lit && id < 0 ? 0.24 : 0) +
          0.034 * sin(t * 1.14 + i) -
          group.position.y) *
        k;
      cue.material.opacity += ((lit ? 0.82 : 0.1) - cue.material.opacity) * k;
      cue.scale.setScalar(1 + 0.033 * sin(t * 2.46 + i));
      animate(t);
      const label = labels[i];
      temp.copy(group.position);
      temp.y += (i === 1 ? 4.96 : 4.73) * c.y;
      temp.project(camera);
      const sx = (temp.x + 1) * w * 0.5,
        sy = (1 - temp.y) * h * 0.5;
      label.style.transform =
        'translate3d(' +
        sx.toFixed(1) +
        'px,' +
        sy.toFixed(1) +
        'px,0) translate(-50%,-100%)';
      label.style.visibility =
        sy < 40 || sy > h - 52 || sx < 42 || sx > w - 42 || temp.z > 1
          ? 'hidden'
          : 'visible';
    });
    if (id >= 0 && !read) {
      const group = islands[id].body;
      group.updateWorldMatrix(true, false);
      const used: { x: number; y: number }[] = [];
      beacons.forEach((b, j) => {
        temp
          .fromArray(stations[id][j])
          .applyMatrix4(group.matrixWorld)
          .project(camera);
        const x = (temp.x + 1) * w * 0.5,
          y = (1 - temp.y) * h * 0.5;
        const overlap = used.some((n) => Math.hypot(n.x - x, n.y - y) < 42);
        const middle = x > 144 && x < w - 76;
        const shown =
          !overlap &&
          x > 19 &&
          x < (vertical ? w - 19 : w * 0.56) &&
          y > (vertical ? (middle ? 82 : 119) : 82) &&
          y < (vertical ? h * 0.508 : h - 58);
        b.style.transform =
          'translate3d(' + x + 'px,' + y + 'px,0) translate(-50%,-50%)';
        b.style.visibility = shown ? 'visible' : 'hidden';
        if (shown) used.push({ x, y });
      });
    }
    renderer.render(scene, camera);
  }
  draw(performance.now());
  return {
    navigate,
    center,
    steer,
    magnify,
    setHover,
    inspect: (i: number) => {
      step = i;
      dirty = true;
    },
    pause: (v: boolean) => {
      paused = v;
      dirty = true;
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      input.abort();
      resize.disconnect();
      const materials = new Set<T.Material>();
      sun.shadow.dispose();
      scene.traverse((o) => {
        if (o instanceof T.Mesh || o instanceof T.Points) {
          o.geometry.dispose();
          for (const m of [o.material].flat()) materials.add(m);
        }
      });
      materials.forEach((m) => m.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
