import * as T from 'three';

// Local axes: +X towards the bill, Y dorsal, Z across the body.
// All meshes share the same bending field so the sail and lateral line follow the spine.
export function blueMarlin() {
  const fish = new T.Group();
  const time = { value: 0 };
  const vertex = `
    uniform float tick;
    varying vec3 norm, eye, local;
    void main(){
      vec3 p=position;local=p;
      float tail = max(0.,1.15-p.x);
      float phase=tick*2.85 + 1.9*p.x;
      float a=.029*tail*tail;
      p.z += a*sin(phase);
      p.y += .011*tail*sin(phase*.7);
      vec3 n=normal;
      n.x -= n.z*(1.9*a*cos(phase)-.058*tail*sin(phase));
      vec4 mv=modelViewMatrix*vec4(p,1.);
      norm=normalize(normalMatrix*n);
      eye=-mv.xyz;
      gl_Position=projectionMatrix*mv;
    }`;
  function enamel(kind: number) {
    return new T.ShaderMaterial({
      uniforms: { tick: time, kind: { value: kind } },
      side: T.DoubleSide,
      vertexShader: vertex,
      fragmentShader: `
      uniform float tick,kind;
      varying vec3 norm, eye, local;
      void main(){
        vec3 N = normalize(norm);
        vec3 V = normalize(eye);
        if(dot(N,V)<0.) N=-N;
        vec3 R = reflect(-V,N);
        float h=local.y;
        float x=local.x;
        float rim=pow(1.-max(0.,dot(N,V)),2.4);
        float top = dot(N,normalize(vec3(.2,.75,.6)));
        vec3 base=mix(vec3(.016,.09,.36),vec3(.035,.31,.86),smoothstep(-.5,1.,top));
        vec3 ice=vec3(.45,.91,1.);
        float lat=h-.055+.04*sin(2.55*x);
        if(kind<.5){
          float band=smoothstep(-.21,.065,lat);
          base=mix(vec3(.56,.8,.94),base,band);
          base=mix(base,vec3(.06,.12,.44),smoothstep(.06,.395,h));
          float stripe=pow(.5+.5*sin(x*24.+h*5.),8.);
          base+=ice*stripe*.26*smoothstep(.01,.125,h)*(1.-smoothstep(.19,.42,h))*(1.-smoothstep(.35,.94,x));
          base+=ice*.7*exp(-abs(lat+.046)*85.);
          base*=.65+.35*max(.0,N.y+.64);
        } else if(kind<1.5) {
          base=mix(vec3(.018,.075,.33),vec3(.07,.54,.98),.47+.44*sin(x*4.+h*3.));
          base+=.075*vec3(.1,.65,1.)*sin(68.*(x+h*.38));
        } else if(kind<2.5) {
          base=vec3(.27,.77,.96);
        } else { base=vec3(.002,.012,.05); }
        float bar=sin(R.y*6.+.9*R.x+.5*R.z+.29*sin(.6*tick));
        float light=pow(max(0.,bar),12.)*.75+pow(max(0.,dot(R,normalize(vec3(.15,.92,.38)))),12.);
        vec3 col=base+(kind>2.5?.07:.34)*light*ice+rim*vec3(.25,.77,1.);
        col+=vec3(.17,.26,.62)*pow(max(.0, -R.y),2.);
        col+=.4*vec3(.7,.97,1.)*pow(max(0.,dot(R,normalize(vec3(-.35,.55,.5)))),30.);
        gl_FragColor=vec4(col,1.);
      }`,
    });
  }
  const body = enamel(0),
    fin = enamel(1),
    bright = enamel(2),
    dark = enamel(3);
  function part(geo: T.BufferGeometry, mat: T.Material) {
    fish.add(new T.Mesh(geo, mat));
  }
  function surface(
    rows: number,
    cols: number,
    at: (i: number, j: number) => T.Vector3,
    mat: T.Material,
  ) {
    const v: number[] = [],
      idx: number[] = [];
    for (let i = 0; i <= rows; i++)
      for (let j = 0; j <= cols; j++) {
        v.push(...at(i / rows, j / cols).toArray());
        if (i && j) {
          const k = i * (cols + 1) + j;
          idx.push(k - cols - 2, k - cols - 1, k, k, k - 1, k - cols - 2);
        }
      }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(v, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    part(g, mat);
  }
  const v = (x: number, y: number, z = 0) => new T.Vector3(x, y, z);
  function tube(pts: T.Vector3[], r: number, mat: T.Material) {
    part(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 32, r, 6, false), mat);
  }
  function bead(pos: T.Vector3, r: number, mat: T.Material) {
    part(new T.SphereGeometry(r, 20, 14).translate(pos.x, pos.y, pos.z), mat);
  }
  // Each knot gives the longitudinal position, upper and lower body profiles.
  const spine = new T.CatmullRomCurve3([
    v(-2.1, 0.04, -0.03),
    v(-1.94, 0.092, -0.06),
    v(-1.72, 0.099, -0.062),
    v(-1.45, 0.15, -0.096),
    v(-0.98, 0.245, -0.19),
    v(-0.37, 0.37, -0.338),
    v(0.26, 0.447, -0.386),
    v(0.73, 0.411, -0.325),
    v(1.04, 0.32, -0.24),
    v(1.31, 0.205, -0.114),
    v(1.54, 0.14, 0.012),
    v(1.71, 0.118, 0.042),
    v(2.25, 0.136, 0.094),
    v(2.92, 0.183, 0.18),
  ]);
  surface(
    128,
    48,
    (u, t) => {
      const p = spine.getPoint(u);
      const a = t * Math.PI * 2,
        r = (p.y - p.z) * 0.5;
      return v(p.x, p.y - r + r * Math.cos(a), r * 0.685 * Math.sin(a));
    },
    body,
  );
  // Ruled fin surfaces with camber; side fins project away from the body.
  function blade(a: T.Vector3[], b: T.Vector3[], rays = 0, thickness = 0.01) {
    const front = new T.CatmullRomCurve3(a),
      rear = new T.CatmullRomCurve3(b);
    function point(u: number, t: number) {
      const p = front.getPoint(u).lerp(rear.getPoint(u), t);
      p.z += thickness * Math.sin(Math.PI * t) * Math.sin(Math.PI * u);
      return p;
    }
    surface(36, 12, point, fin);
    tube(a, 0.009, bright);
    tube(b, 0.005, bright);
    for (let i = 1; i <= rays; i++) {
      const t = i / (rays + 1);
      tube(
        Array.from({ length: 9 }, (_, k) =>
          point(k / 8, t).add(v(0, 0, 0.004)),
        ),
        0.0035,
        bright,
      );
    }
  }
  blade(
    [v(0.62, 0.378), v(0.4, 0.698), v(0.082, 0.96), v(-0.29, 1.07)],
    [v(-1.42, 0.106), v(-0.52, 0.369), v(-0.125, 0.625), v(-0.29, 1.07)],
    10,
    0.055,
  );
  for (const sign of [1, -1]) {
    const tip = v(-2.59, sign * 0.94 + 0.04);
    blade(
      [v(-1.815, 0.04), v(-1.98, sign * 0.315), v(-2.26, sign * 0.702), tip],
      [v(-2.11, 0.018), v(-2.19, sign * 0.415), v(-2.387, sign * 0.76), tip],
      3,
      0.038,
    );
    const tip2 = v(-1.63, 0.012 + sign * 0.305);
    blade(
      [v(-1.22, sign * 0.081), v(-1.48, sign * 0.239), tip2],
      [v(-1.51, sign * 0.063), v(-1.538, sign * 0.19), tip2],
    );
    const z = sign;
    const wingTip = v(-0.67, -0.632, 0.85 * z);
    blade(
      [
        v(0.629, -0.082, 0.234 * z),
        v(0.308, -0.29, 0.52 * z),
        v(-0.24, -0.492, 0.75 * z),
        wingTip,
      ],
      [
        v(0.232, -0.133, 0.249 * z),
        v(0.012, -0.294, 0.48 * z),
        v(-0.25, -0.511, 0.664 * z),
        wingTip,
      ],
      3,
      0.043 * z,
    );
    tube(
      [
        v(0.75, 0.228, 0.193 * z),
        v(0.63, 0.078, 0.265 * z),
        v(0.67, -0.084, 0.256 * z),
        v(0.79, -0.219, 0.161 * z),
      ],
      0.012,
      dark,
    );
    tube(
      [
        v(0.795, 0.228, 0.18 * z),
        v(0.67, 0.074, 0.26 * z),
        v(0.72, -0.108, 0.246 * z),
        v(0.8, -0.202, 0.175 * z),
      ],
      0.006,
      bright,
    );
    tube(
      [
        v(1.018, -0.035, 0.191 * z),
        v(1.21, -0.015, 0.143 * z),
        v(1.493, 0.046, 0.062 * z),
        v(1.732, 0.058, 0.021 * z),
      ],
      0.012,
      dark,
    );
    bead(v(1.063, 0.111, 0.18 * z), 0.082, dark);
    bead(v(1.064, 0.115, 0.2 * z), 0.068, bright);
    bead(v(1.066, 0.116, 0.226 * z), 0.052, dark);
    bead(v(1.087, 0.137, 0.271 * z), 0.014, bright);
  }
  blade(
    [v(0.14, -0.34), v(-0.217, -0.524), v(-0.57, -0.566)],
    [v(-0.095, -0.318), v(-0.31, -0.429), v(-0.57, -0.566)],
    1,
  );
  return {
    object: fish,
    tick: (s: number) => {
      time.value = s;
    },
  };
}
