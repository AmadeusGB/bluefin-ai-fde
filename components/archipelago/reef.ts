import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { chart } from './chart';
const { sin, cos, PI } = Math;
export function seed(n: number) {
  return () => (n = (Math.imul(n, 1664525) + 1013904223) >>> 0) / 4294967296;
}
export class Batch {
  parts: T.BufferGeometry[] = [];
  add(
    g: T.BufferGeometry,
    color: T.ColorRepresentation,
    x: number,
    y: number,
    z: number,
  ) {
    const geom = g.index ? g.toNonIndexed() : g;
    if (geom !== g) g.dispose();
    geom.deleteAttribute('uv');
    geom.translate(x, y, z);
    const rgb = new T.Color(color),
      count = geom.attributes.position.count,
      data = new Float32Array(count * 3);
    for (let i = 0; i < data.length; i += 3) rgb.toArray(data, i);
    geom.setAttribute('color', new T.BufferAttribute(data, 3));
    this.parts.push(geom);
  }
  box(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: number,
    rot = 0,
  ) {
    this.add(new T.BoxGeometry(w, h, d).rotateY(rot), c, x, y, z);
  }
  finish(parent: T.Object3D, unlit = false) {
    const merged = mergeGeometries(this.parts);
    this.parts.forEach((g) => g.dispose());
    this.parts = [];
    const model = new T.Mesh(
      merged,
      unlit
        ? new T.MeshBasicMaterial({ vertexColors: true })
        : new T.MeshLambertMaterial({ vertexColors: true, flatShading: true }),
    );
    parent.add(model);
    return model;
  }
}
// The four sets of concrete piers, coral shelves and beacon towers use two draws per island.
export function shore(group: T.Group, id: number) {
  const rock = new Batch(),
    light = new Batch(),
    rand = seed(822 + id * 181);
  const accent = new T.Color(chart[id].color).getHex(),
    led = [0x5088ff, 0xff9f38, 0x24d7be, 0xe167c2][id];
  const deck = (
    y: number,
    r: number,
    r2: number,
    h: number,
    c: number,
    s = 32,
  ) => rock.add(new T.CylinderGeometry(r, r2, h, s), c, 0, y, 0);
  deck(-0.66, 3.01, 3.38, 0.93, 0x15375b, 16);
  deck(-0.25, 3.09, 3.08, 0.28, 0x175283);
  deck(-0.092, 3.17, 3.19, 0.095, 0x9ac9cf);
  deck(-0.04, 3.15, 3.12, 0.08, 0x28557b);
  const ring = (
    y: number,
    r: number,
    width: number,
    c: number,
    length = PI * 2,
    off = 0,
  ) =>
    light.add(
      new T.TorusGeometry(r, width, 5, 64, length)
        .rotateX(-PI / 2)
        .rotateY(off),
      c,
      0,
      y,
      0,
    );
  ring(-0.16, 3.13, 0.041, accent);
  ring(0.01, 2.78, 0.021, led);
  ring(0.01, 3.08, 0.013, accent);
  const sign = id % 2 ? 1 : -1;
  for (let k = 0; k < 45; k++) {
    const a = ((k + rand() * 0.6) * PI * 2) / 45,
      radius = 3.09 + rand() * 0.4;
    const px = sin(a) * radius,
      pz = cos(a) * radius,
      h = 0.19 + rand() * 0.55;
    rock.add(
      new T.DodecahedronGeometry(1)
        .scale(0.25 + rand() * 0.36, h, 0.32 + rand() * 0.26)
        .rotateY(a),
      [0x175475, 0x234870, 0x132e59, 0x33657d, 0x196783][k % 5],
      px,
      -0.88,
      pz,
    );
    if (k % 3 === 0)
      light.add(
        new T.OctahedronGeometry(0.055),
        accent,
        px * 1.07,
        -0.39,
        pz * 1.07,
      );
  }
  for (let j = 0; j < 22; j++) {
    const a = (0.66 + rand() * 4.86) * sign,
      r = 2.85 + rand() * 0.21,
      x = sin(a) * r,
      z = cos(a) * r;
    const h = 0.21 + rand() * 0.51 + 0.18 * Math.max(-z, 0);
    rock.add(
      new T.CylinderGeometry(0.032, 0.053, h * 0.68, 6),
      0x162747,
      x,
      h * 0.32,
      z,
    );
    for (let k = 0; k < 2; k++)
      rock.add(
        new T.ConeGeometry(h * (0.315 - k * 0.068), h * 0.65, 6),
        [0x27c5b1, 0x0e7794, 0x29a89d, 0x0a6683, 0x50d39c][(j + k) % 5],
        x,
        h * (0.61 + k * 0.26),
        z,
      );
  }
  for (const side of [-1, 1]) {
    const x = side * 1.03;
    for (let k = 0; k < 3; k++) {
      const z = 2.84 + k * 0.4;
      rock.box(x, -0.41, z, 0.1, 0.8, 0.1, 0x356196);
      light.box(x, 0.005, z, 0.11, 0.08, 0.11, 0xffedb5);
    }
    light.box(x, -0.012, 3.35, 0.03, 0.028, 1.18, accent);
    for (let j = 0; j < 4; j++)
      rock.box(
        side * 1.69,
        j * 0.028 - 0.04,
        2.4 - j * 0.091,
        0.38,
        0.04,
        0.22,
        0x97b6cf,
        side * 0.47,
      );
  }
  for (let j = 0; j < 8; j++)
    rock.box(0, -0.126, 2.91 + j * 0.14, 2, 0.17, 0.123, 0x497694);
  for (let k = 0; k < 20; k++) {
    const a = k * PI * 0.1;
    light.box(
      2.95 * sin(a),
      0.017,
      2.95 * cos(a),
      0.16,
      0.025,
      0.041,
      k % 2 ? accent : 0xffebaa,
      a,
    );
  }
  const x = sign * 2.66,
    z = 0.71;
  rock.add(new T.CylinderGeometry(0.085, 0.2, 1.22, 8), 0x99d2ee, x, 0.61, z);
  light.add(new T.SphereGeometry(0.129, 10, 6), 0xffef98, x, 1.29, z);
  rock.finish(group);
  light.finish(group, true);
  const cue = new T.Mesh(
    new T.TorusGeometry(3.88, 0.042, 5, 84),
    new T.MeshBasicMaterial({
      color: accent,
      transparent: true,
      opacity: 0.01,
    }),
  );
  cue.rotation.x = -PI * 0.5;
  cue.position.y = -0.69;
  group.add(cue);
  return cue;
}

export function scenery(scene: T.Scene) {
  const rand = seed(7211),
    land = new Batch(),
    lights = new Batch();
  // An irregular blue skyline all around the navigable water.
  for (let k = 0; k < 106; k++) {
    const a = (k * PI) / 53,
      r = 26 + rand() * 27;
    const x = sin(a) * r,
      z = cos(a) * r,
      h = 2.3 + rand() * 8;
    land.add(
      new T.IcosahedronGeometry(1, 0).scale(4 + rand() * 6, h, 6).rotateY(a),
      [0x173566, 0x1c4674, 0x245383, 0x244174][k % 4],
      x,
      -1.6,
      z,
    );
    if (k % 3 === 0)
      for (let j = 0; j < 10; j++) {
        const w = 0.27 + rand() * 0.41,
          height = rand() * 3.3 + 0.48,
          px = sin(a + j * 0.023) * 22,
          pz = cos(a + j * 0.023) * 22;
        land.box(px, height * 0.5 - 0.9, pz, w, height, w, 0x164478, a);
        lights.box(px, height - 0.88, pz, w, 0.052, w, 0x50c5ff, a);
        for (let u = 0; u < 4; u++)
          lights.box(
            px - 0.51 * w * sin(a),
            (height * (u + 1)) / 5 - 0.89,
            pz - 0.51 * w * cos(a),
            w * 0.6,
            0.043,
            0.05,
            (j + u) % 3 ? 0x43adff : 0xffbb71,
            a,
          );
      }
  }
  for (let i = 0; i < 44; i++) {
    const a = rand() * PI * 2,
      r = 13 + rand() * 8;
    for (let j = 0; j < 6; j++) {
      const h = 0.26 + rand() * (2.6 - 0.36 * j);
      const x = sin(a) * r + rand() * 2 - 1,
        z = cos(a) * r + rand() * 2 - 1;
      land.add(
        new T.DodecahedronGeometry(0.68).rotateY(a).scale(1, h, 1),
        0x185581,
        x,
        -0.82,
        z,
      );
      if (j === 2)
        lights.add(
          new T.OctahedronGeometry(0.08),
          0x85dfff,
          x,
          h * 0.66 - 0.78,
          z,
        );
    }
  }
  land.finish(scene);
  lights.finish(scene, true);
  const boat = new T.Group(),
    b = new Batch();
  b.add(
    new T.CylinderGeometry(0.45, 0.3, 0.185, 9).scale(1, 1, 0.45),
    0xeee6ce,
    0,
    0.08,
    0,
  );
  b.box(0.035, 0.6, 0, 0.035, 1.12, 0.036, 0xa6c3de);
  for (const s of [-1, 1]) {
    const shape = new T.Shape();
    shape.moveTo(0.043 * s, 0.235);
    shape.lineTo(0.395 * s, 0.235);
    shape.quadraticCurveTo(0.264 * s, 0.46, 0.044 * s, s < 0 ? 1.16 : 0.9);
    shape.closePath();
    b.add(
      new T.ExtrudeGeometry(shape, { depth: 0.032, bevelEnabled: false }),
      s > 0 ? 0xff8842 : 0xffecb5,
      0,
      0,
      0,
    );
  }
  b.finish(boat);
  const boats = [boat, boat.clone(), boat.clone(), boat.clone()];
  scene.add(...boats);
  const points = new T.BufferGeometry(),
    v = [];
  for (let j = 0; j < 530; j++)
    v.push(rand() * 48 - 24, rand() ** 4 * 11 - 0.51, rand() * 42 - 21);
  points.setAttribute('position', new T.Float32BufferAttribute(v, 3));
  const sparks = new T.Points(
    points,
    new T.PointsMaterial({
      color: 0x93ecff,
      transparent: true,
      opacity: 0.76,
      size: 0.056,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
  );
  scene.add(sparks);
  return (t: number) => {
    sparks.rotation.y = t * 0.013;
    sparks.position.y = sin(t * 0.6) * 0.18;
    boats.forEach((v, k) => {
      const a = t * 0.039 + (k * PI) / 2 + 0.43;
      v.position.set(
        11.8 * sin(a),
        -0.78 + 0.048 * sin(t * 1.8 + k),
        10.64 * cos(a),
      );
      v.rotation.set(0.06 * cos(t + k), a, 0.088 * sin(t * 1.77 + k));
    });
  };
}
