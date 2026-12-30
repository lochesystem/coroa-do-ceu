import * as T from 'three'
import { teamInk, alive } from './battle.js'

// Faint honeycomb with a Fresnel rim. A minimum angular size keeps distant
// squads visible without changing the raycast or physics radius.
export function squadShells(scene) {
  const geometry = new T.SphereGeometry(1, 24, 16)
  const materials = teamInk.map(
    (color) =>
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { ink: { value: new T.Color(color) } },
        vertexShader: `
     varying vec3 localDir;
     varying vec3 N;
     varying vec3 V;
     void main(){
       localDir=position;
       N=normalMatrix*normal;
       vec4 v=modelViewMatrix*vec4(position,1.);
       V=-v.xyz;
       gl_Position=projectionMatrix*v;
     }`,
        fragmentShader: `
     varying vec3 localDir;
     varying vec3 N;
     varying vec3 V;
     uniform vec3 ink;
     void main(){
       float rim=pow(1.-max(0.,dot(normalize(N),normalize(V))),2.);
       vec3 p=normalize(localDir);
       vec2 uv=7.*p.xz/(1.+abs(p.y));
       vec2 cell=vec2(1.,1.73205);
       vec2 a=mod(uv,cell)-cell*.5,b=mod(uv-cell*.5,cell)-cell*.5;
       vec2 g=abs(dot(a,a)<dot(b,b)?a:b);
       float h=max(dot(g,vec2(.5,.866)),g.x);
       float edge=smoothstep(.435,.5,h)*(1.-smoothstep(.04,.21,fwidth(h)));
       gl_FragColor=vec4(ink,.055+rim*.88+.15*edge);
       #include <colorspace_fragment>
     }`,
      }),
  )
  const shells = Array.from({ length: 8 }, () => {
    const o = new T.Mesh(geometry, materials[0])
    o.visible = false
    scene.add(o)
    return o
  })
  return (s, id, eye, obscured) => {
    for (const [i, o] of shells.entries()) {
      const p = s?.planes[i]
      o.visible = s?.mode === 'squad' && i !== id && alive(p) && !obscured(eye, p, s.time, s.arena)
      if (!o.visible) continue
      o.material = materials[s.teams[i]]
      o.position.copy(p)
      const d = eye.distanceTo(o.position)
      o.visible = d > 10
      o.scale.setScalar(Math.max(8.4, d * 0.017))
    }
  }
}
