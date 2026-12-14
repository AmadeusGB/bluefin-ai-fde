import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const { PI, cos, sin } = Math;
const navy = 0x122655,
  ink = 0x162045,
  blue = 0x315adb,
  ice = 0xb7fcff;
const gold = 0xffbc48,
  cream = 0xfff7d7,
  orange = 0xff6522,
  ember = 0x912634;

// Tint in linear space. One lit mesh and one unlit mesh per moving assembly.
class Kit {
  private batches: T.BufferGeometry[][] = [[], []];

  add(g: T.BufferGeometry, c: number, glow = false) {
    const part = g.index ? g.toNonIndexed() : g;
    if (part !== g) g.dispose();
    part.deleteAttribute('uv');
    const tint = new T.Color(c);
    const rgb = new Float32Array(part.getAttribute('position').count * 3);
    for (let i = 0; i < rgb.length; i += 3) tint.toArray(rgb, i);
    part.setAttribute('color', new T.BufferAttribute(rgb, 3));
    this.batches[+glow].push(part);
  }

  box(
    c: number,
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    ry = 0,
    glow = false,
  ) {
    this.add(
      new T.BoxGeometry(w, h, d).rotateY(ry).translate(x, y, z),
      c,
      glow,
    );
  }

  disk(c: number, r: number, y: number, h: number, glow = false) {
    this.add(new T.CylinderGeometry(r, r, h, 48).translate(0, y, 0), c, glow);
  }

  flush(root: T.Group) {
    this.batches.forEach((parts, i) => {
      if (!parts.length) return;
      const material = i
        ? new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide })
        : new T.MeshPhongMaterial({
            vertexColors: true,
            side: T.DoubleSide,
            shininess: 26,
            specular: 0x2e3651,
          });
      root.add(new T.Mesh(mergeGeometries(parts), material));
      parts.forEach((g) => g.dispose());
      parts.length = 0;
    });
  }
}

function archive(root: T.Group) {
  const kit = new Kit();
  kit.disk(navy, 2.54, 0.088, 0.174);
  kit.disk(0x709cfa, 2.48, 0.19, 0.04, true);
  kit.disk(blue, 2.42, 0.25, 0.09);
  kit.disk(0x262879, 2.19, 0.34, 0.1);
  kit.disk(gold, 1.74, 0.44, 0.12);
  kit.disk(ink, 1.71, 0.59, 0.23);
  kit.disk(blue, 1.8, 0.76, 0.13);
  kit.disk(ice, 1.75, 0.835, 0.035, true);
  for (let i = 0; i < 22; i++) {
    const a = i * 0.2856;
    kit.box(
      i % 3 ? 0x6698ff : ice,
      0.16,
      0.17,
      0.055,
      1.696 * sin(a),
      0.59,
      1.696 * cos(a),
      a,
      true,
    );
  }

  // Faceted archive stacks along the far edge of the rotunda.
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const x = side * [1.78, 1.29, 0.74][i],
        z = [-1.02, -1.5, -1.92][i];
      const h = [1.7, 2.62, 1.92][i] + (side === 1 ? 0.23 : 0);
      const r = [0.32, 0.39, 0.24][i];
      const tower = (
        radius: number,
        y: number,
        height: number,
        color: number,
        glow = false,
      ) =>
        kit.add(
          new T.CylinderGeometry(radius, radius, height, 6).translate(x, y, z),
          color,
          glow,
        );
      tower(r, h / 2, h, navy);
      for (let y = 0.61; y < h - 0.18; y += 0.265) {
        tower(r + 0.016, y, 0.115, i === 1 ? 0x3987ff : 0x7553f5, true);
      }
      tower(r + 0.035, h - 0.06, 0.11, gold);
      tower(r * 0.72, h + 0.036, 0.11, ice, true);
      kit.add(
        new T.ConeGeometry(r * 0.69, i === 1 ? 0.54 : 0.27, 6).translate(
          x,
          h + (i === 1 ? 0.35 : 0.205),
          z,
        ),
        0x51cfff,
      );
    }
  }

  // Each block of paper bends continuously from the spine to the fore edge.
  for (const side of [-1, 1]) {
    function leaf(
      c: number,
      w: number,
      depth: number,
      height: number,
      level: number,
      from = 0,
      z = 0,
      lit = false,
    ) {
      const g = new T.BoxGeometry(w, height, depth, 18, 1, 1);
      const p = g.getAttribute('position');
      for (let j = 0; j < p.count; j++) {
        const u = from + w / 2 + p.getX(j) * side;
        p.setX(j, side * u);
        p.setY(j, p.getY(j) + level + 0.34 * sin(u * 1.49) + 0.15 * u);
        p.setZ(j, p.getZ(j) + z);
      }
      g.computeVertexNormals();
      kit.add(g.rotateX(0.38).translate(0, 1.19, 0.27), c, lit);
    }
    leaf(navy, 2.17, 2.42, 0.17, -0.11);
    leaf(gold, 2.16, 2.41, 0.055, -0.002);
    leaf(0xf8d095, 2.06, 2.26, 0.245, 0.144);
    for (let i = 0; i < 3; i++)
      leaf(cream, 2.08 - i * 0.009, 2.29, 0.042, 0.08 + i * 0.087);
    leaf(0xfff9e9, 2.085, 2.31, 0.043, 0.296);
    leaf(0x305dd6, 0.78, 0.15, 0.015, 0.325, 0.34, -0.79);
    for (let k = 0; k < 6; k++) {
      leaf(
        k === 5 ? 0xcb924b : 0x8094c7,
        k === 5 ? 0.86 : 1.43 - (k % 3) * 0.1,
        0.052,
        0.015,
        0.326,
        0.34,
        -0.49 + k * 0.238,
      );
    }
    leaf(0xe8862c, 0.13, 1.55, 0.02, 0.339, 1.66, -0.37);
  }
  for (let k = 0; k < 5; k++) {
    const depth = 0.149 + k * 0.116;
    kit.box(
      navy,
      1.1 - k * 0.093,
      depth,
      0.201,
      0,
      depth / 2,
      2.456 - k * 0.177,
    );
    kit.box(
      k === 4 ? gold : 0x8ea9ee,
      1.13 - k * 0.093,
      0.123,
      0.205,
      0,
      0.211 + k * 0.116,
      2.456 - k * 0.177,
    );
  }
  for (const side of [-1, 1]) {
    for (let k = 0; k < 8; k++) {
      const a = side * (0.336 + k * 0.175);
      kit.box(
        k % 2 ? 0x5f6cff : 0x7755e0,
        0.2,
        0.041,
        0.314,
        2.216 * sin(a),
        0.301,
        2.216 * cos(a),
        a,
      );
    }
  }
  kit.flush(root);

  const jewel = new T.Group();
  root.add(jewel);
  const facets = [0xbdfbff, 0x7acfff, 0x3b6fff, 0xb9a1ff, 0x9c69ff, 0x29dcfc];
  for (let i = 0; i < 6; i++) {
    const a = (i * PI) / 3,
      b = ((i + 1) * PI) / 3;
    for (const sign of [-1, 1]) {
      const points = [
        0.63 * cos(a),
        0.06,
        0.63 * sin(a),
        0.63 * cos(b),
        0.06,
        0.63 * sin(b),
        0.09 * sign,
        sign * 0.925,
        0,
      ];
      const tri = new T.BufferGeometry();
      tri.setAttribute('position', new T.Float32BufferAttribute(points, 3));
      tri.computeVertexNormals();
      kit.add(
        tri,
        sign === 1 ? facets[i] : [0x7146db, 0x4021c5, 0x7b73ff][i % 3],
        true,
      );
    }
  }
  kit.flush(jewel);
  const halo = new T.Group();
  root.add(halo);
  kit.add(
    new T.TorusGeometry(1.06, 0.019, 5, 64).rotateX(PI / 2),
    0x8ffaff,
    true,
  );
  for (let i = 0; i < 7; i++) {
    kit.add(
      new T.OctahedronGeometry(i % 2 ? 0.065 : 0.106).translate(
        1.06 * cos(i * 0.898),
        i % 2 ? 0.31 : 0,
        1.06 * sin(i * 0.898),
      ),
      i % 2 ? ice : gold,
      true,
    );
  }
  kit.flush(halo);
  return (t: number) => {
    const h = 3.21 + 0.12 * sin(t * 1.75);
    jewel.position.set(0, h, -0.18);
    jewel.rotation.y = t * 0.84;
    halo.position.set(0, h - 0.18, -0.18);
    halo.rotation.set(0.18, -t * 0.52, 0.33, 'ZXY');
  };
}

function auditorium(root: T.Group) {
  const kit = new Kit();
  kit.disk(ember, 2.54, 0.095, 0.19);
  kit.disk(0xffb437, 2.53, 0.21, 0.047, true);
  kit.disk(0xff8433, 2.47, 0.266, 0.074);
  kit.disk(ink, 2.35, 0.314, 0.045);
  kit.disk(ember, 1.24, 0.409, 0.156);
  kit.disk(gold, 1.23, 0.51, 0.046, true);
  kit.disk(0x632232, 1.2, 0.555, 0.052);
  kit.disk(orange, 0.93, 0.6, 0.045);

  // Sweep a rectangular beam around Y. The upper awning curves in elevation too.
  function arc(
    c: number,
    radius: number,
    width: number,
    y: number,
    h: number,
    start: number,
    end: number,
    arch = 0,
    glow = false,
  ) {
    const g = new T.BoxGeometry(
      1,
      h,
      width,
      Math.ceil((end - start) * 14),
      1,
      1,
    );
    const p = g.getAttribute('position');
    for (let i = 0; i < p.count; i++) {
      const a = start + (end - start) * (p.getX(i) + 0.5),
        r = radius + p.getZ(i);
      p.setXYZ(i, r * sin(a), y + p.getY(i) - arch * cos(a), r * cos(a));
    }
    g.computeVertexNormals();
    kit.add(g, c, glow);
  }
  for (let k = 0; k < 3; k++) {
    const r = 1.465 + k * 0.408,
      y = 0.44 + k * 0.14;
    for (const s of [-1, 1]) {
      const a = s === 1 ? 0.151 : -1.38,
        b = s === 1 ? 1.38 : -0.151;
      arc(0x52243c, r, 0.405, (0.3 + y) / 2, y - 0.29, a, b);
      arc(k === 2 ? orange : 0xd94226, r, 0.34, y, 0.085, a, b);
      for (let i = 0; i < 8; i++) {
        const th = a + ((i + 0.5) * (b - a)) / 8;
        kit.box(
          i % 3 ? gold : cream,
          r * 0.133,
          0.12,
          0.098,
          (r + 0.106) * sin(th),
          y + 0.084,
          (r + 0.106) * cos(th),
          th,
        );
      }
    }
    kit.box(ember, 0.396 + k * 0.075, y - 0.34, 0.407, 0, (y + 0.34) / 2, r);
    kit.box(cream, 0.42 + k * 0.075, 0.064, 0.366, 0, y, r);
  }
  for (const s of [-1, 1]) {
    for (const a of [1.49, 2.16, 2.7]) {
      const x = s * 2.09 * sin(a),
        z = 2.09 * cos(a),
        h = 2.1 - 0.81 * cos(a);
      kit.box(ember, 0.255, h, 0.32, x, 0.31 + h / 2, z, s * a);
      kit.box(
        gold,
        0.089,
        h,
        0.1,
        x * 0.923,
        0.31 + h / 2,
        z * 0.923,
        s * a,
        true,
      );
    }
  }
  for (const [color, r, w, y, h, isLight] of [
    [ember, 2, 0.84, 2.4, 0.19, 0],
    [orange, 2, 0.945, 2.6, 0.235, 0],
    [gold, 2.461, 0.047, 2.61, 0.084, 1],
    [cream, 2, 0.975, 2.758, 0.083, 0],
    [0xff672a, 2, 0.81, 2.812, 0.04, 0],
    [cream, 1.53, 0.075, 2.5, 0.118, 1],
  ])
    arc(color, r, w, y, h, 1.325, 2 * PI - 1.325, 0.92, !!isLight);
  for (let i = -5; i <= 5; i++) {
    const a = PI + i * 0.317;
    arc(gold, 2.3, 0.037, 2.834, 0.022, a - 0.135, a + 0.135, 0.92, true);
    if (i !== 5) arc(ember, 2, 0.8, 2.836, 0.016, a + 0.152, a + 0.165, 0.92);
  }
  // A little lectern on the stage and a microphone within reach.
  kit.box(ember, 0.544, 0.059, 0.369, 0, 0.653, 0.467);
  kit.box(cream, 0.412, 0.368, 0.255, 0, 0.867, 0.467);
  kit.box(orange, 0.326, 0.302, 0.032, 0, 0.878, 0.592);
  kit.box(navy, 0.627, 0.084, 0.383, 0, 1.06, 0.467);
  kit.box(gold, 0.619, 0.027, 0.38, 0, 1.108, 0.467, 0, true);
  kit.add(
    new T.CylinderGeometry(0.016, 0.016, 0.226, 6)
      .rotateX(-0.58)
      .translate(0.173, 1.197, 0.478),
    ink,
  );
  kit.add(
    new T.SphereGeometry(0.047, 8, 5).translate(0.173, 1.295, 0.414),
    navy,
  );

  // Projector and segmented LED spectrum, with an independent pulsing emblem.
  function screen(g: T.BufferGeometry, c: number, glow = false) {
    kit.add(g.rotateX(-0.195).translate(0, 1.972, -0.666), c, glow);
  }
  screen(new T.BoxGeometry(3.56, 2.24, 0.23), ember);
  screen(
    new T.BoxGeometry(3.45, 2.16, 0.056).translate(0, 0, 0.142),
    gold,
    true,
  );
  screen(new T.BoxGeometry(3.34, 2.03, 0.03).translate(0, 0, 0.185), ink, true);
  screen(new T.CircleGeometry(0.857, 40).translate(0, 0, 0.22), orange, true);
  screen(
    new T.TorusGeometry(0.866, 0.043, 6, 44).translate(0, 0, 0.235),
    cream,
    true,
  );
  const triangle = new T.Shape();
  triangle.moveTo(-0.291, -0.53);
  triangle.lineTo(0.561, 0);
  triangle.lineTo(-0.291, 0.53);
  triangle.closePath();
  screen(
    new T.ExtrudeGeometry(triangle, {
      depth: 0.048,
      bevelThickness: 0.022,
      bevelSize: 0.028,
      bevelSegments: 2,
    }).translate(0.03, 0, 0.238),
    cream,
    true,
  );
  for (const side of [-1, 1]) {
    kit.add(
      new T.CylinderGeometry(0.17, 0.26, 0.66, 10).translate(
        side * 0.98,
        0.885,
        -0.013,
      ),
      ink,
    );
    kit.add(
      new T.CylinderGeometry(0.181, 0.18, 0.061, 10).translate(
        side * 0.98,
        1.219,
        -0.013,
      ),
      gold,
      true,
    );
  }
  kit.flush(root);
  const signals: T.Group[] = [];
  for (let k = 0; k < 3; k++) {
    const signal = new T.Group();
    root.add(signal);
    for (const s of [-1, 1]) {
      kit.box(
        k === 0 ? gold : orange,
        0.102,
        1,
        0.032,
        s * (1.065 + 0.213 * k),
        0,
        0.013,
        0,
        true,
      );
    }
    kit.flush(signal);
    signal.position.set(0, 2.015, -0.445);
    signal.rotation.x = -0.195;
    signals.push(signal);
  }
  return (t: number) => {
    signals.forEach((signal, i) => {
      signal.scale.y = 0.8 + 0.47 * sin(2.5 * t + i * 1.86);
    });
  };
}

export function buildLearning(
  index: number,
  root: T.Group,
): (t: number) => void {
  const animate = index === 0 ? archive(root) : auditorium(root);
  animate(0);
  return animate;
}
