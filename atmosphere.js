import * as T from 'three'
import { rand, tau } from './sim.js'

// Light transport is baked in tools/clouds.py. All cards share a single atlas and draw call.
export function cumulus(scene, map) {
  const r = rand(426),
    centers = [],
    dims = []
  for (let i = 0; i < 56; i++) {
    const layer = i < 24 ? 0 : i < 44 ? 1 : 2
    const a = (tau * (i + r() * 0.73)) / [24, 20, 12][layer],
      rad = [5300, 3050, 1570][layer] + r() * 790
    const width = (0.65 + r() * 0.65) * [2250, 1430, 990][layer]
    centers.push(
      Math.cos(a) * rad,
      [1250, 880, 1320][layer] + r() * [640, 470, 360][layer],
      Math.sin(a) * rad,
    )
    dims.push(width, width * (0.33 + 0.19 * r()), Math.floor(6 * r()), r() * tau)
  }
  const plane = new T.PlaneGeometry(1, 1),
    geo = new T.InstancedBufferGeometry()
  geo.index = plane.index
  geo.attributes = plane.attributes
  geo.setAttribute('base', new T.InstancedBufferAttribute(new Float32Array(centers), 3))
  geo.setAttribute('sizeTile', new T.InstancedBufferAttribute(new Float32Array(dims), 4))
  geo.instanceCount = centers.length / 3
  const uniforms = {
    arena: { value: 0 },
    inside: { value: 0 },
    atlas: { value: map },
    time: { value: 0 },
    eye: { value: new T.Vector3() },
  }
  const mat = new T.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    vertexShader: `
 attribute vec3 base;attribute vec4 sizeTile;
 uniform float time;uniform vec3 eye;
 varying vec2 card;varying vec2 tex;varying vec3 dir;varying float opacity;
 void main(){
 vec3 p=base+vec3(205.,18.,91.)*sin(time*.022+sizeTile.w);
 vec3 toEye=eye-p;
 float d=length(toEye);
 vec3 right=normalize(vec3(toEye.z,0.,-toEye.x)+vec3(.0001,0.,0.));
 vec3 up=normalize(cross(toEye,right));
 vec3 v=p+right*position.x*sizeTile.x+up*position.y*sizeTile.y;
 dir=v-eye;
 opacity=smoothstep(.26,.82,d/sizeTile.x)*(1.-smoothstep(5800.,9800.,d));
 card=uv;tex=(uv*.99+.005+vec2(mod(sizeTile.z,2.),floor(sizeTile.z/2.)))/vec2(2.,3.);
 gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);
 }`,
    fragmentShader: `
 uniform float arena,inside;uniform sampler2D atlas;varying vec2 card;varying vec2 tex;varying vec3 dir;varying float opacity;
 void main(){
 vec4 c=texture2D(atlas,tex);
 vec2 border=min(card,1.-card);
 c.a*=smoothstep(.0,.092,min(border.x,border.y))*(1.-smoothstep(.79,.97,abs(normalize(dir).y)));
 vec3 d=normalize(dir);float sun=max(0.,dot(d,normalize(vec3(.32,.23,-.89))));
 c.rgb=mix(c.rgb,vec3(.93,.84,.83),.16)+vec3(.3,.12,-.06)*pow(sun,7.);
 if(arena>.5)c.rgb*=arena>1.5?vec3(.99,.64,.53):vec3(.73,.85,.99);
 gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(vec4(c.rgb,c.a*opacity*.94*(1.-smoothstep(.02,.78,inside))*(1.-smoothstep(.972,1.,sun)))));
 }`,
  })
  const deck = new T.Mesh(geo, mat)
  deck.frustumCulled = false
  deck.renderOrder = -10
  scene.add(deck)
  return (t, eye, arena, inside = 0) => {
    uniforms.inside.value = inside
    uniforms.arena.value = arena
    uniforms.time.value = t
    uniforms.eye.value.copy(eye)
  }
}
