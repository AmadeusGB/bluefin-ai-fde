import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { blueMarlin } from './marlin';
import type { OceanKind } from './tidal-scene';

const TAU = Math.PI * 2;
const v = (x: number, y: number, z: number) => new T.Vector3(x, y, z);

function lacquer(tint: number) {
  // Analytic studio lighting, no HDRI fetches or post-processing passes.
  return new T.ShaderMaterial({
    uniforms: { enamel: { value: new T.Color(tint) } },
    vertexShader: `
      varying vec3 normalV,eye;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        eye=-p.xyz;
        normalV=normalMatrix*normal;
        gl_Position=projectionMatrix*p;
      }`,
    fragmentShader: `
      uniform vec3 enamel;
      varying vec3 normalV,eye;
      void main(){
        vec3 n=normalize(normalV), e=normalize(eye);
        vec3 r=reflect(-e,n);
        float edge=pow(1.-max(dot(e,n),0.),2.25);
        float box=smoothstep(.39,.6,r.y)*(1.-smoothstep(.62,.9,r.y));
        float sun=pow(max(0.,dot(r,normalize(vec3(-.65,.85,.8)))),12.);
        float strip=exp(-11.*abs(r.x+r.z*.32-.36));
        vec3 color=enamel*(.16+.71*max(n.y*.5+.55,0.))+.035*vec3(.32,.64,1.);
        color+=vec3(.45,.89,1.)*(box*.57+edge*.88+strip*.7);
        color+=vec3(.95,1.,1.)*sun+vec3(.23,.19,.77)*pow(max(-r.y,.0),3.);
        gl_FragColor=vec4(color,1.);
      }`,
  });
}

function ring(
  g: T.Group,
  radius: number,
  width: number,
  mat: T.Material,
  x = 0,
  y = 0,
) {
  const obj = new T.Mesh(new T.TorusGeometry(radius, width, 12, 140), mat);
  obj.rotation.set(x, y, 0);
  g.add(obj);
  return obj;
}

export function sculpture(kind: OceanKind) {
  if (kind === 'marlin') return blueMarlin();
  const object = new T.Group();
  const blue = lacquer(0x418bfa);
  const light = lacquer(0x87dcff);
  const pearl = new T.MeshBasicMaterial({ color: 0xcdf8ff });
  if (kind === 'pages') {
    const layers: T.Group[] = [];
    const plate = new RoundedBoxGeometry(2.85, 0.122, 2.28, 3, 0.06);
    const edges = new T.BoxGeometry(2.75, 0.104, 2.19);
    const border = new T.EdgesGeometry(edges);
    edges.dispose();
    const outline = new T.LineBasicMaterial({
      color: 0xb4e8ff,
      transparent: true,
      opacity: 0.83,
    });
    for (let i = 0; i < 5; i++) {
      const sheet = new T.Group();
      sheet.add(
        new T.Mesh(plate, i === 4 ? light : blue),
        new T.LineSegments(border, outline),
      );
      sheet.position.y = (i - 2) * 0.51;
      object.add(sheet);
      layers.push(sheet);
    }
    const line = new T.BoxGeometry(1.18, 0.014, 0.043);
    const ink = new T.MeshBasicMaterial({ color: 0x124991 });
    for (let k = 0; k < 6; k++) {
      const bar = new T.Mesh(line, ink);
      bar.position.set(-0.08, 0.069, -0.63 + k * 0.25);
      bar.scale.x = [1.68, 1.23, 1.63, 1.39, 1.52, 0.77][k];
      bar.position.x = -0.98 + bar.scale.x * 0.59;
      layers[4].add(bar);
    }
    return {
      object,
      tick: (s: number) =>
        layers.forEach((l, i) => {
          l.rotation.y = 0.58 + (i - 2) * (0.09 + 0.135 * Math.sin(0.94 * s));
          l.position.y = (i - 2) * (0.51 + 0.059 * Math.sin(1.3 * s));
        }),
    };
  }
  if (kind === 'network') {
    const grid = new T.IcosahedronGeometry(1.57, 3);
    const line = new T.LineSegments(
      new T.WireframeGeometry(grid),
      new T.LineBasicMaterial({
        color: 0x7bcaff,
        transparent: true,
        opacity: 0.38,
      }),
    );
    grid.dispose();
    object.add(line);
    const pts = new T.IcosahedronGeometry(1.57, 2);
    const coords = pts.getAttribute('position');
    const dots = new T.InstancedMesh(
      new T.SphereGeometry(1, 8, 6),
      light,
      coords.count / 3,
    );
    const key = new Set<string>();
    const matrix = new T.Matrix4();
    let total = 0;
    for (let i = 0; i < coords.count; i++) {
      const pos = new T.Vector3().fromBufferAttribute(coords, i);
      const id = pos
        .toArray()
        .map((n) => n.toFixed(3))
        .join(',');
      if (key.has(id)) continue;
      key.add(id);
      const size = total % 9 === 0 ? 0.109 : 0.046;
      dots.setMatrixAt(
        total++,
        matrix.makeScale(size, size, size).setPosition(pos),
      );
    }
    dots.count = total;
    object.add(dots);
    pts.dispose();
    const inner = new T.Mesh(new T.IcosahedronGeometry(0.76, 0), blue);
    object.add(inner);
    ring(object, 2.08, 0.021, light, 1.1, 0.33);
    ring(object, 2.12, 0.012, pearl, -1.15, 0.18);
    return {
      object,
      tick: (s: number) => {
        line.rotation.y = dots.rotation.y = s * 0.2;
        inner.rotation.y = -0.32 * s;
      },
    };
  }
  if (kind === 'loop') {
    const loop = new T.Mesh(
      new T.TorusKnotGeometry(1.08, 0.256, 240, 24, 2, 3),
      blue,
    );
    const filament = new T.Mesh(
      new T.TorusKnotGeometry(1.08, 0.011, 240, 6, 2, 3),
      pearl,
    );
    filament.scale.setScalar(1.29);
    object.add(loop, filament);
    return {
      object,
      tick: (s: number) => {
        loop.rotation.y = filament.rotation.y = s * 0.27;
        loop.rotation.z = filament.rotation.z = 0.18 * Math.sin(0.7 * s);
      },
    };
  }
  const core = new T.Mesh(new T.IcosahedronGeometry(0.87, 0), blue);
  const shell = new T.LineSegments(
    new T.EdgesGeometry(core.geometry),
    new T.LineBasicMaterial({ color: 0x9dffff }),
  );
  core.add(shell);
  object.add(core);
  const rings = [
    ring(object, 1.25, 0.075, light, 0.55, 0.5),
    ring(object, 1.58, 0.145, blue, 0.5, 0.3),
    ring(object, 1.98, 0.045, light, 0.7, 0.38),
  ];
  const bead = new T.SphereGeometry(0.114, 16, 12);
  rings.forEach((r, i) => {
    const ball = new T.Mesh(bead, pearl);
    ball.position.x = r.geometry.parameters.radius;
    r.add(ball);
    r.rotation.z = i * 2.09;
  });
  return {
    object,
    tick: (s: number) => {
      core.rotation.set(s * 0.34, s * 0.48, 0.3);
      rings.forEach((r, i) => {
        r.rotation.x =
          (i % 2 ? 1 : -1) * (0.86 + 0.53 * Math.sin(0.57 * s + i * 1.23));
        r.rotation.y = (i - 1) * 0.64 + 0.31 * Math.cos(0.6 * s + i);
        r.rotation.z = s * (0.68 - i * 0.12) + i * 2.09;
      });
    },
  };
}

// Flowing filaments staggered along the Z axis and sparse bioluminescent points.
export function wake(marlin: boolean) {
  const object = new T.Group();
  const points: number[] = [],
    hues: number[] = [];
  const count = marlin ? 42 : 22;
  const pos = (u: number, t: number) => {
    const angle = TAU * u + 0.42 * t;
    if (!marlin)
      return v(
        2.48 * Math.cos(angle),
        0.58 * Math.sin(angle) + 0.22 * Math.cos(angle * 2 + t * 2) - 0.79,
        2.43 * Math.sin(angle),
      );
    const x = (u - 0.5) * 10;
    return v(
      x,
      0.36 * Math.cos(1.11 * x + t * 1.47) -
        0.97 +
        t * 0.58 +
        0.052 * x * x +
        0.13 * x,
      0.64 * Math.sin(x + t * 5) - 0.52,
    );
  };
  for (let i = 0; i < count; i++) {
    const t = i / count;
    for (let j = 0; j < 106; j++) {
      for (const u of [j / 106, (j + 1) / 106]) {
        points.push(...pos(u, t).toArray());
        const strength =
          (marlin ? 0.56 : 0.32) *
          Math.pow(Math.sin(Math.PI * u), 2) *
          (0.35 + 0.65 * Math.cos(t * 11) ** 2);
        hues.push(0.16 * strength, (0.4 + 0.6 * t) * strength, strength);
      }
    }
  }
  const path = new T.BufferGeometry();
  path.setAttribute('position', new T.Float32BufferAttribute(points, 3));
  path.setAttribute('color', new T.Float32BufferAttribute(hues, 3));
  const line = new T.LineSegments(
    path,
    new T.LineBasicMaterial({
      transparent: true,
      depthWrite: false,
      opacity: marlin ? 0.51 : 0.39,
      vertexColors: true,
      blending: T.AdditiveBlending,
    }),
  );
  object.add(line);
  let seed = 893;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const flecks: number[] = [];
  for (let i = 0; i < (marlin ? 610 : 245); i++) {
    const t = random();
    const point = pos(random(), t);
    const spread = random() ** 3;
    point.y += (random() - 0.35) * 4.9 * spread;
    point.z += (random() - 0.5) * 2;
    flecks.push(...point.toArray());
  }
  const drops = new T.BufferGeometry();
  drops.setAttribute('position', new T.Float32BufferAttribute(flecks, 3));
  const stars = new T.Points(
    drops,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      uniforms: { tick: { value: 0 } },
      vertexShader: `
      uniform float tick;
      varying float blink;
      void main(){
        vec3 p=position;
        float ph=sin(p.x*103.97+p.y*117.3)*16.;
        p.y+=.12*sin(ph+tick);p.x+=.145*cos(tick*.76+ph);
        blink=.6+.4*cos(2.*ph+.8*tick);
        vec4 m=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*m; gl_PointSize=(2.5+blink*4.)*(9./-m.z);
      }`,
      fragmentShader: `
      varying float blink;
      void main(){
        float r=length(gl_PointCoord-.5);
        gl_FragColor=vec4(.36,.86,1.,blink*(.95*exp(-70.*r*r)+.24*exp(-14.*r*r)));
      }`,
    }),
  );
  object.add(stars);
  return {
    object,
    tick: (s: number) => {
      line.rotation.x = 0.18 * Math.sin(0.71 * s);
      line.rotation.y = 0.09 * Math.cos(0.62 * s);
      stars.material.uniforms.tick.value = s;
      object.rotation.z = (marlin ? 0.145 : -0.16) + 0.032 * Math.sin(s * 0.73);
    },
  };
}
