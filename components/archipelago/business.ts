import * as T from 'three';

const tau = Math.PI * 2;
const ivory = 0xfff5d8;
const teal = 0x086476;
const mint = 0x43e6c4;
const ink = 0x103056;
const orange = 0xff730d;
const amber = 0xffb01d;
const rose = 0xff548c;
const champagne = 0xffb36b;
const plum = 0x521f5b;

// Bake every rigid body directly into a single indexed, vertex-coloured mesh.
// The arm pivots, moving cartons and planet are the only independent bodies.
class Assembly {
  private xyz: number[] = [];
  private normals: number[] = [];
  private rgb: number[] = [];
  private index: number[] = [];

  add(
    geometry: T.BufferGeometry,
    color: number,
    x: number,
    y: number,
    z: number,
  ) {
    const offset = this.xyz.length / 3;
    const p = geometry.getAttribute('position');
    const n = geometry.getAttribute('normal');
    const c = new T.Color(color);
    for (let i = 0; i < p.count; i++) {
      this.xyz.push(p.getX(i) + x, p.getY(i) + y, p.getZ(i) + z);
      this.normals.push(n.getX(i), n.getY(i), n.getZ(i));
      this.rgb.push(c.r, c.g, c.b);
    }
    const ix = geometry.index;
    for (let i = 0; i < (ix?.count ?? p.count); i++) {
      this.index.push(offset + (ix ? ix.getX(i) : i));
    }
    geometry.dispose();
  }

  box(
    color: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    yaw = 0,
  ) {
    this.add(new T.BoxGeometry(w, h, d).rotateY(yaw), color, x, y, z);
  }

  drum(
    color: number,
    x: number,
    y: number,
    z: number,
    radius: number,
    height: number,
    base = radius,
  ) {
    this.add(
      new T.CylinderGeometry(radius, base, height, radius > 1 ? 48 : 16),
      color,
      x,
      y,
      z,
    );
  }

  path(color: number, points: T.Vector3[], radius: number) {
    const curve = new T.CatmullRomCurve3(points);
    this.add(
      new T.TubeGeometry(curve, points.length * 2, radius, 6),
      color,
      0,
      0,
      0,
    );
  }

  finish(parent: T.Group) {
    const geometry = new T.BufferGeometry();
    geometry.setAttribute(
      'position',
      new T.Float32BufferAttribute(this.xyz, 3),
    );
    geometry.setAttribute(
      'normal',
      new T.Float32BufferAttribute(this.normals, 3),
    );
    geometry.setAttribute('color', new T.Float32BufferAttribute(this.rgb, 3));
    geometry.setIndex(this.index);
    const object = new T.Mesh(
      geometry,
      new T.MeshPhongMaterial({
        vertexColors: true,
        specular: 0x41415b,
        shininess: 48,
        side: T.DoubleSide,
      }),
    );
    parent.add(object);
    return object;
  }
}

function pivot(parent: T.Group, x: number, y: number, z: number) {
  const group = new T.Group();
  group.position.set(x, y, z);
  parent.add(group);
  return group;
}

function carton(a: Assembly, size: number) {
  a.box(0xf2a355, 0, 0, 0, size, size * 0.84, size * 0.84);
  a.box(0xffdc99, 0, 0, 0, size * 0.21, size * 0.85, size * 0.85);
  a.box(
    ivory,
    size * 0.27,
    0.05 * size,
    size * 0.427,
    size * 0.29,
    size * 0.21,
    0.012,
  );
  a.box(
    ink,
    size * 0.27,
    0.074 * size,
    size * 0.441,
    size * 0.19,
    0.038 * size,
    0.01,
  );
}

function armLink(parent: T.Group, length: number, width: number) {
  const a = new Assembly();
  const r = width * 0.73;
  a.box(orange, 0, length * 0.5, 0, width, length, width * 0.83);
  a.box(
    amber,
    -0.035,
    length * 0.52,
    0.018,
    width * 0.94,
    length * 0.81,
    width * 0.92,
  );
  a.box(
    ink,
    -0.018,
    length * 0.5,
    width * 0.51,
    width * 0.46,
    length * 0.43,
    0.028,
  );
  a.box(
    mint,
    -0.018,
    length * 0.56,
    width * 0.54,
    width * 0.14,
    length * 0.24,
    0.023,
  );
  for (const sign of [-1, 1]) {
    a.add(
      new T.CylinderGeometry(0.062, 0.062, length, 8),
      0x475376,
      width * 0.53,
      length / 2,
      0.12 * sign,
    );
    a.add(
      new T.CylinderGeometry(r, r, 0.18, 20).rotateX(Math.PI / 2),
      orange,
      0,
      0,
      sign * width * 0.45,
    );
    a.add(
      new T.CylinderGeometry(r * 0.78, r * 0.78, 0.12, 20).rotateX(Math.PI / 2),
      ink,
      0,
      0,
      sign * (width * 0.45 + 0.12),
    );
    a.add(
      new T.CylinderGeometry(r * 0.48, r * 0.48, 0.14, 16).rotateX(Math.PI / 2),
      mint,
      0,
      0,
      sign * (width * 0.45 + 0.13),
    );
  }
  a.finish(parent);
}

function factory(root: T.Group) {
  const a = new Assembly();
  // A repeated, north-light sawtooth silhouette. Each bay has a skylight.
  a.box(ink, 0, 0.14, -0.76, 3.62, 0.28, 1.88);
  a.box(0x099d98, 0, 0.72, -0.76, 3.52, 0.98, 1.79);
  a.box(0x63ffe1, 0, 1.08, -0.76, 3.62, 0.14, 1.88);
  for (let i = -1; i <= 1; i++) {
    const x = i * 1.18;
    const profile = new T.Shape();
    profile.moveTo(-0.59, 0);
    profile.lineTo(0.59, 0);
    profile.lineTo(0.59, 0.85);
    profile.lineTo(-0.59, 0.1);
    profile.closePath();
    a.add(
      new T.ExtrudeGeometry(profile, { depth: 1.82, bevelEnabled: false }),
      teal,
      x,
      1.14,
      -1.68,
    );
    a.add(
      new T.BoxGeometry(1.46, 0.13, 1.94).rotateZ(0.566),
      ivory,
      x,
      1.64,
      -0.77,
    );
    a.add(
      new T.BoxGeometry(1.16, 0.09, 1.6).rotateZ(0.566),
      mint,
      x,
      1.74,
      -0.77,
    );
    for (const z of [-1.18, -0.76, -0.34]) {
      a.add(
        new T.BoxGeometry(1.18, 0.025, 0.05).rotateZ(0.566),
        ivory,
        x,
        1.79,
        z,
      );
    }
    a.box(ivory, x - 0.54, 0.73, 0.16, 0.095, 1.17, 0.13);
    for (let k = -1; k <= 1; k++) {
      a.box(ink, x + k * 0.31, 0.74, 0.15, 0.28, 0.5, 0.07);
      a.box(0x81ffe3, x + k * 0.31, 0.83, 0.19, 0.24, 0.24, 0.03);
    }
  }
  for (const s of [-1, 1]) {
    const podX = s * 2.085;
    a.drum(ink, podX, 0.14, -0.36, 0.39, 0.28, 0.428);
    a.drum(teal, podX, 0.84, -0.36, 0.37, 1.19);
    a.drum(mint, podX, 1.393, -0.36, 0.368, 0.135);
    a.drum(ivory, podX, 1.534, -0.36, 0.195, 0.153, 0.388);
    a.drum(orange, podX, 1.651, -0.36, 0.113, 0.101);
    for (const h of [0.32, 0.91, 1.32])
      a.drum(ivory, podX, h, -0.36, 0.386, 0.07);
    a.path(
      mint,
      [
        new T.Vector3(podX, 0.64, -0.36),
        new T.Vector3(podX, 0.64, 0.36),
        new T.Vector3(s * 1.66, 0.64, 0.48),
        new T.Vector3(s * 1.66, 0.64, 0.12),
      ],
      0.065,
    );
    for (let i = 0; i < 4; i++) {
      a.box(teal, s * 1.773, 0.67, -1.41 + i * 0.43, 0.065, 0.55, 0.32);
      a.box(mint, s * 1.81, 0.73, -1.41 + i * 0.43, 0.035, 0.32, 0.27);
    }
  }
  for (let i = 0; i < 2; i++) {
    const x = 1.17 - i * 0.65;
    const h = 2.94 - 0.54 * i;
    a.drum(ivory, x, h / 2, -1.78, 0.19, h, 0.285);
    a.drum(teal, x, h - 0.3, -1.78, 0.224, 0.22);
    a.drum(0x45e2c7, x, h, -1.78, 0.234, 0.09);
    a.drum(ink, x, h + 0.046, -1.78, 0.158, 0.018);
  }
  // Conveyor and robot turntable.
  for (const x of [-1.53, -0.36, 1.53])
    a.box(teal, x, 0.21, 1.44, 0.22, 0.42, 0.63);
  a.box(ink, 0, 0.38, 1.44, 3.74, 0.21, 0.78);
  for (let i = -11; i <= 11; i++) {
    a.add(
      new T.CylinderGeometry(0.07, 0.07, 0.72, 8).rotateX(Math.PI / 2),
      0x6695ae,
      i * 0.16,
      0.48,
      1.44,
    );
  }
  a.box(mint, 0, 0.44, 1.84, 3.58, 0.082, 0.047);
  a.drum(ink, -0.8, 0.18, 0.69, 0.55, 0.36, 0.7);
  a.drum(mint, -0.8, 0.37, 0.69, 0.53, 0.095);
  a.drum(amber, -0.8, 0.65, 0.69, 0.36, 0.5, 0.49);
  a.drum(ink, -0.8, 0.86, 0.69, 0.35, 0.18);
  a.finish(root);

  const shoulder = pivot(root, -0.8, 1.08, 0.69);
  const elbow = pivot(shoulder, 0, 2.18, 0);
  const wrist = pivot(elbow, 0, 2.55, 0);
  armLink(shoulder, 2.18, 0.56);
  armLink(elbow, 2.55, 0.43);
  const claw = new Assembly();
  claw.drum(orange, 0, -0.05, 0, 0.26, 0.4, 0.23);
  claw.drum(ink, 0, -0.27, 0, 0.25, 0.13, 0.37);
  claw.box(mint, 0, -0.354, 0, 0.77, 0.072, 0.38);
  for (const s of [-1, 1]) claw.box(ink, s * 0.393, -0.49, 0, 0.08, 0.34, 0.35);
  claw.finish(wrist);
  const packageBody = new Assembly();
  carton(packageBody, 0.72);
  packageBody.finish(wrist).position.y = -0.695;
  const belt = new Assembly();
  carton(belt, 0.46);
  const packages = [belt.finish(root)];
  for (let i = 1; i < 3; i++) {
    const item = packages[0].clone();
    root.add(item);
    packages.push(item);
  }
  return (t: number) => {
    shoulder.rotation.z = 0.34 + 0.096 * Math.sin(t * 1.23);
    const angle = -1.54 + 0.231 * Math.sin(t * 1.23 + 0.7);
    elbow.rotation.z = angle - shoulder.rotation.z;
    wrist.rotation.z = -angle;
    packages.forEach((item, i) => {
      const u = (t * 0.16 + i / 3) % 1;
      const s = Math.min(1, Math.min(u, 1 - u) * 10);
      item.scale.setScalar(s);
      item.position.set((u - 0.5) * 3.65, 0.55 + s * 0.194, 1.44);
    });
  };
}

function radial(angle: number, radius: number, height: number) {
  return new T.Vector3(
    Math.sin(angle) * radius,
    height,
    Math.cos(angle) * radius,
  );
}

// A continuous canopy with scalloped eaves. Tangential highlights and
// contrasting inner surfaces make the upward sweep legible at map scale.
function canopy(a: Assembly) {
  const sample = (theta: number, v: number, drop: number) => {
    const peak = (0.5 - 0.5 * Math.cos(6 * theta)) ** 1.6;
    const wing = Math.sin(theta) ** 2;
    return radial(
      theta,
      0.67 + v * (1.05 + peak * 0.42 + wing * 0.37),
      1.3 +
        0.2 * (1 - v) ** 2 +
        (0.12 + peak * (0.52 + wing * 0.66)) * v ** 2.3 -
        drop,
    );
  };
  for (let panel = 0; panel < 6; panel++) {
    const start = (panel * tau) / 6;
    for (const [v0, v1, d0, d1, color] of [
      [0, 0.72, 0, 0, 0xffd9e4],
      [0.72, 1, 0, 0, 0xfff6eb],
      [1, 1, 0, 0.085, champagne],
      [1, 0.98, 0.085, 0.16, rose],
      [0.98, 0, 0.16, 0.16, 0xc93c79],
    ]) {
      const xyz: number[] = [];
      const indices: number[] = [];
      const count = v0 === v1 || v1 === 0.98 ? 1 : 5;
      for (let i = 0; i <= 16; i++) {
        for (let j = 0; j <= count; j++) {
          const p = sample(
            start + (i * tau) / 96,
            T.MathUtils.lerp(v0, v1, j / count),
            T.MathUtils.lerp(d0, d1, j / count),
          );
          xyz.push(p.x, p.y, p.z);
          const k = i * (count + 1) + j;
          if (i < 16 && j < count)
            indices.push(
              k,
              k + 1,
              k + count + 2,
              k,
              k + count + 2,
              k + count + 1,
            );
        }
      }
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(xyz, 3));
      g.setIndex(indices);
      g.computeVertexNormals();
      a.add(g, color, 0, 0, 0);
    }
    for (const f of [0, 0.5]) {
      const line = Array.from({ length: 8 }, (_, i) =>
        sample(start + (f * tau) / 6, i / 7, -0.019),
      );
      a.path(f === 0 ? rose : ivory, line, f === 0 ? 0.038 : 0.024);
    }
  }
}

function hall(root: T.Group) {
  const a = new Assembly();
  a.drum(plum, 0, 0.1, 0, 1.94, 0.2, 2.12);
  a.drum(rose, 0, 0.22, 0, 1.89, 0.08);
  a.drum(ivory, 0, 0.3, 0, 1.84, 0.12, 1.96);
  a.drum(0x502872, 0, 0.8, 0, 1.62, 0.94, 1.54);
  for (let i = 0; i < 36; i++) {
    const theta = (i * tau) / 36;
    const p = radial(theta, 1.608, 0.78);
    a.box(i % 3 ? 0xb75ab0 : 0x79459d, p.x, p.y, p.z, 0.24, 0.78, 0.045, theta);
    a.box(0xffb2d6, p.x, 1.066, p.z, 0.201, 0.099, 0.061, theta);
    if (i % 3 === 0 && i !== 0) {
      const q = radial(theta, 1.7, 0.79);
      a.drum(ivory, q.x, q.y, q.z, 0.086, 0.88, 0.034);
    }
  }
  a.drum(champagne, 0, 1.197, 0, 1.78, 0.11, 1.7);
  a.box(plum, 0, 0.74, 1.686, 1.13, 0.9, 0.195);
  for (const s of [-1, 1]) {
    a.box(0xffb980, s * 0.2, 0.762, 1.8, 0.33, 0.86, 0.042);
    a.box(ivory, s * 0.51, 0.78, 1.81, 0.115, 0.88, 0.15);
  }
  for (let i = 0; i < 4; i++) {
    a.box(
      0xfff0dd,
      0,
      0.042 + i * 0.08,
      2.344 - i * 0.15,
      1.55 - i * 0.14,
      0.084,
      0.21,
    );
    a.box(rose, 0, 0.088 + i * 0.08, 2.344 - i * 0.15, 0.68, 0.022, 0.215);
  }
  canopy(a);
  a.drum(plum, 0, 1.434, 0, 0.71, 0.29);
  a.drum(champagne, 0, 1.605, 0, 0.68, 0.09);
  a.drum(0xff84b9, 0, 1.699, 0, 0.5, 0.11, 0.616);
  a.finish(root);

  const globe = pivot(root, 0, 3.07, 0);
  const b = new Assembly();
  b.add(new T.IcosahedronGeometry(0.759, 1), 0xeb3581, 0, 0, 0);
  // Node coordinates are shared by the meridians and both parallels.
  for (const sign of [-1, 1]) {
    b.add(
      new T.TorusGeometry(0.777, 0.025, 6, 40).rotateX(Math.PI / 2),
      champagne,
      0,
      0.392 * sign,
      0,
    );
    b.add(new T.IcosahedronGeometry(0.113, 1), ivory, 0, 0.87 * sign, 0);
    for (let i = 0; i < 8; i++) {
      const point = radial((i * tau) / 8, 0.777, sign * 0.392);
      b.add(
        new T.IcosahedronGeometry(i % 2 ? 0.084 : 0.109, 1),
        ivory,
        point.x,
        point.y,
        point.z,
      );
    }
  }
  for (let i = 0; i < 4; i++) {
    b.add(
      new T.TorusGeometry(0.87, 0.024, 6, 36).rotateY((i * tau) / 8),
      champagne,
      0,
      0,
      0,
    );
  }
  const planet = b.finish(globe);
  const orbit = new Assembly();
  orbit.add(new T.TorusGeometry(1.252, 0.048, 8, 64), champagne, 0, 0, 0);
  for (let i = 0; i < 3; i++) {
    orbit.add(
      new T.IcosahedronGeometry(0.133, 1),
      i === 0 ? rose : ivory,
      Math.cos((i * tau) / 3) * 1.252,
      Math.sin((i * tau) / 3) * 1.252,
      0,
    );
  }
  const ring = orbit.finish(globe);
  ring.rotation.order = 'ZXY';
  const axis = pivot(globe, 0, 0, 0);
  axis.rotation.set(1.21, -0.14, 0.5, 'ZXY');
  axis.add(ring);
  return (t: number) => {
    globe.position.y = 3.07 + 0.077 * Math.sin(t * 1.6);
    planet.rotation.set(0.12, t * 0.31, -0.22);
    ring.rotation.z = t * 0.55;
  };
}

export function buildBusiness(
  index: number,
  root: T.Group,
): (t: number) => void {
  return index === 2 ? factory(root) : hall(root);
}
