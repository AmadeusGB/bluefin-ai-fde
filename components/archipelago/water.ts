import * as T from 'three';

// The depth colour, island caustics and sailing lanes share world coordinates, so
// wakes stay on the sea even when the navigator orbits or changes perspective.
export function water(scene: T.Scene, coasts: T.Vector3[]) {
  const time = { value: 0 },
    docked = { value: -1 },
    focus = { value: -1 },
    marker = { value: new T.Vector3(0, 0, 0) };
  const sea = new T.Mesh(
    new T.PlaneGeometry(200, 200, 1, 1).rotateX(-Math.PI / 2),
    new T.ShaderMaterial({
      uniforms: { time, docked, coasts: { value: coasts }, focus, marker },
      vertexShader: `varying vec3 P;
      void main(){P=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
      fragmentShader: `uniform vec3 coasts[4];uniform float time,focus,docked;uniform vec3 marker;varying vec3 P;
    float hash(vec2 p){vec3 t=fract(p.xyx*vec3(.1031,.1030,.0973));t+=dot(t,t.yzx+33.33);return fract((t.x+t.y)*t.z);}
    float noise(vec2 p){
      vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
    }
    void main(){
      vec2 uv=P.xz;float t=time*.45;
      vec2 u=uv*vec2(1.8,6.2);float lo=noise(uv*.62+t*.23);
      float h=noise(u+vec2(t,lo*2.6-t))+noise(u*1.81-vec2(t*.51,t*1.4))*.37;
      float soft=noise(uv*.25+vec2(t*.04,.0));
      vec3 rgb=mix(vec3(.012,.071,.195),vec3(.016,.277,.487),soft*.63+lo*.32);
      rgb+=vec3(.055,.15,.19)*h*.51;
      float line=0.,coast=0.,shallow=0.,shadow=0.;
      for(int i=0;i<4;i++){
        if(docked>=0.&&abs(docked-float(i))>.5)continue;
        vec2 end=coasts[i].xz;
        float radius=coasts[i].y;
        vec2 r=uv-end;
        float dist=length(r)/radius;float surf=dist+.22*h+.28*lo-3.94;
        coast+=.41*exp(-30.*abs(surf))+.15*exp(-21.*abs(surf-.3))+.21*exp(-18.*abs(surf-.63-.17*sin(2.*t)));
        shallow+=exp(-1.69*abs(surf));
        shadow+=1.-smoothstep(3.08,3.84,length(r-vec2(.38,.22))/radius);
        float z=clamp(dot(uv,end)/dot(end,end),0.,1.);
        float dx=length(uv-z*end-end.yx*vec2(1.,-1.)*sin(z*3.14159)*.108);
        float dash=smoothstep(.26,.4,fract(z*length(end)*2.18-t*.32));
        float vis=smoothstep(.7,2.2,length(uv)) * smoothstep(3.68,4.3,dist);
        float hw=max(fwidth(dx)*.69,.013);
        line+=vis*((1.-smoothstep(.019,.023+hw,dx))*dash*.82 +.22*exp(-7.*dx))*(abs(float(i)-focus)<.5?1.:.53);
      }
      float a=length(uv-marker.xy)-mod(marker.z,1.)*.9;
      float ripple=exp(-abs(a)*32.)*(1.-mod(marker.z,1.));
      float wave=smoothstep(1.0,1.29,h);
      float halo=exp(-length(uv)*.31);
      rgb+=vec3(.015,.265,.29)*(shallow*(.68+.52*h)+.36*halo);
      rgb+=vec3(.32,.78,.85)*(coast+wave*(.16+.43*shallow)+line+ripple);
      rgb*=1.-min(1.,shadow)*.61;
      float horizon=smoothstep(14.,39.,length(uv));
      rgb=mix(rgb,vec3(.119,.35,.62)+vec3(.1,.07,.1)*lo,horizon);
      gl_FragColor=vec4(rgb,1.);
    }`,
    }),
  );
  sea.position.y = -0.8;
  scene.add(sea);
  const sky = new T.Mesh(
    new T.SphereGeometry(118, 32, 16),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      vertexShader: `varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec3 p;void main(){vec3 d=normalize(p);float a=max(d.y,0.);
 vec3 c=mix(vec3(.32,.62,.93),vec3(.03,.126,.43),smoothstep(0.,.38,a));
 float m=length(d-normalize(vec3(-.46,.12,-1.)));
 c+=vec3(.81,.64,.375)*(.21*exp(-m*4.)+1.-smoothstep(.041,.043,m));
 gl_FragColor=vec4(c,1.);}`,
    }),
  );
  scene.add(sky);
  return { time, focus, marker, docked };
}
