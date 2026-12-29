import * as T from 'three'
import { ground, blocks, spawn, rand, clamp, tau } from './sim.js'
export const V = T.Vector3,
  box = new T.BoxGeometry(),
  sphere = new T.SphereGeometry(1, 16, 10),
  mat = (c) => new T.MeshStandardMaterial({ color: c, roughness: 0.68 }),
  lit = (c) => new T.MeshBasicMaterial({ color: c }),
  group = (parent, x = 0, y = 0, z = 0) => {
    let g = new T.Group()
    parent.add(g)
    g.position.set(x, y, z)
    return g
  }
export function mesh(g, geo, c, x = 0, y = 0, z = 0, X = 1, Y = X, Z = X) {
  let m = new T.Mesh(geo, typeof c === 'number' ? mat(c) : c)
  g.add(m)
  m.position.set(x, y, z)
  m.scale.set(X, Y, Z)
  return m
}
export function inst(g, geo, m, n) {
  let o = new T.InstancedMesh(geo, m, n),
    d = new T.Object3D()
  o.count = 0
  g.add(o)
  return (x, y, z, w, h, t, c, a = 0) => {
    d.position.set(x, y, z)
    d.scale.set(w, h, t)
    d.rotation.y = a
    d.updateMatrix()
    o.setMatrixAt(o.count, d.matrix)
    o.setColorAt(o.count++, new T.Color(c))
  }
}
export function world(scene) {
  const sun = new T.DirectionalLight(0xffedcc, 2.55)
  sun.position.set(-200, 420, 270)
  scene.add(sun, new T.HemisphereLight(0xe8f7ff, 0x9cabb8, 1.86))
  scene.background = new T.Color(0x93d7f6)
  scene.fog = new T.FogExp2(0xafdffa, 0.000235)
  let r = rand(725),
    sky = mesh(
      scene,
      new T.SphereGeometry(11000, 48, 32),
      new T.ShaderMaterial({
        side: T.BackSide,
        depthWrite: false,
        vertexShader:
          'varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: `varying vec3 v;
 float hash(vec2 p){return fract(sin(dot(p,vec2(37.13,85.21)))*2345.12);}
 float n(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);}
 void main(){vec3 d=normalize(v);float h=max(d.y,0.),l=max(dot(d,normalize(vec3(-.65,.48,-.7))),0.);
 vec3 c=mix(vec3(.81,.925,.98),vec3(.035,.32,.68),pow(h,.48));
 vec2 p=d.xz/(h+.035)*2.1;
 float f=n(p)*.51+n(2.37*p)*.27+n(p*5.7)*.145+n(13.*p)*.075;
 c=mix(c,mix(vec3(.78,.86,.97),vec3(1.),smoothstep(.5,.72,f)),smoothstep(.48,.68,f)*smoothstep(.02,.25,h));
 gl_FragColor=vec4(c+vec3(1.,.8,.47)*(.4*pow(l,20.)+pow(l,780.)),1.);}`,
      }),
    )
  sky.renderOrder = -2
  let water = mesh(
    scene,
    new T.PlaneGeometry(19000, 19000, 96, 96),
    new T.ShaderMaterial({
      uniforms: { time: { value: 0 } },
      vertexShader:
        'varying vec3 v;uniform float time;void main(){v=(modelMatrix*vec4(position,1.)).xyz;float a=v.x*.012+v.z*.007-time;float b=v.x*.005-v.z*.014+time*1.3;v.y+=sin(a)*1.8+sin(b);v.xz+=vec2(cos(a),cos(b));gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);}',
      fragmentShader: `varying vec3 v;uniform float time;
 void main(){vec2 p=v.xz;vec3 e=normalize(cameraPosition-v);float d=distance(cameraPosition,v);
 float a=sin(p.x*.22+sin(p.y*.16-time)+time)+.6*sin(p.y*.48+p.x*.12+time*1.6)+.38*cos(p.x*1.4-p.y*.7-time);
 vec3 N=normalize(vec3(a*.12,1.,.1*cos(p.x*.14+time+p.y*.13)));
 float f=pow(1.-max(0.,dot(e,N)),3.);
 float s=pow(max(0.,dot(reflect(-e,N),normalize(vec3(-.65,.48,-.7)))),140.);
 vec3 c=mix(vec3(.02,.36,.49),vec3(.06,.68,.73),.52+.22*sin(p.x*.006+p.y*.003)+a*.07);
 float foam=smoothstep(1.37,1.95,a)*.38*(1.-smoothstep(230.,1300.,d));
 c=mix(c,vec3(.55,.81,.92),.48*f)+s*.88+foam;
 gl_FragColor=vec4(mix(c,vec3(.71,.87,.95),smoothstep(1100.,6200.,d)),1.);}`,
    }),
  )
  water.rotation.x = -Math.PI / 2
  const geo = new T.PlaneGeometry(7200, 7200, 288, 288)
  geo.rotateX(-Math.PI / 2)
  let pos = geo.attributes.position,
    cols = [],
    trees = inst(scene, new T.ConeGeometry(1, 1, 5), mat(0xffffff), 6500)
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i),
      z = pos.getZ(i),
      h = ground(x, z)
    pos.setY(i, h || -14)
    let steep = Math.hypot(h - ground(x + 15, z), h - ground(x, z + 15)) > 19,
      c = new T.Color(
        h < 17
          ? 0xffdf99
          : steep
            ? h > 280
              ? 0xb69b81
              : 0xd3bf93
            : h > 640
              ? 0x548364
              : h > 190
                ? 0x689937
                : 0x94bb45,
      )
    c.multiplyScalar(0.78 + 0.23 * r() + 0.05 * Math.sin(z * 0.04))
    cols.push(c.r, c.g, c.b)
    if (!steep && h > 24 && h < 620 && r() < 0.48) {
      let k = 9 + 18 * r()
      trees(x, h + k * 0.36, z, k * 0.32, k, k * 0.32, r() < 0.6 ? 0x1b654b : 0x388049)
    }
  }
  let indices = []
  for (let i = 0; i < geo.index.count; i += 3) {
    let a = geo.index.getX(i),
      b = geo.index.getX(i + 1),
      c = geo.index.getX(i + 2)
    if (Math.max(pos.getY(a), pos.getY(b), pos.getY(c)) > 0) indices.push(a, b, c)
  }
  geo.setIndex(indices)
  geo.computeVertexNormals()
  geo.setAttribute('color', new T.Float32BufferAttribute(cols, 3))
  let terrain = new T.MeshLambertMaterial({ vertexColors: true })
  terrain.onBeforeCompile = (shader) => {
    shader.vertexShader =
      'varying vec3 loc;\n' +
      shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n loc=position;')
    shader.fragmentShader =
      'varying vec3 loc;\n' +
      shader.fragmentShader.replace(
        '#include <color_fragment>',
        `#include <color_fragment>
 float stripe=sin(loc.y*.46+sin(loc.z*.055+loc.x*.03)*1.3)*.045+sin(loc.y*.096+loc.x*.015)*.061;
 float slope=smoothstep(.21,.75,abs(normalize(cross(dFdx(loc),dFdy(loc))).y));
 vec3 cliff=mix(vec3(.29,.18,.127),vec3(.78,.655,.45),clamp(.56+stripe*3.+loc.y*.0005,0.,1.));
 diffuseColor.rgb=mix(cliff,diffuseColor.rgb,slope);
 diffuseColor.rgb=mix(vec3(.91,.83,.55),diffuseColor.rgb,smoothstep(0.,24.,loc.y));
 diffuseColor.rgb*=.92+sin(loc.x*.041+sin(loc.z*.026))*sin(loc.z*.08)*.085;
 `,
      )
  }
  mesh(scene, geo, terrain)
  let build = inst(scene, box, mat(0xffffff), 3800),
    glow = inst(scene, box, lit(0xffffff), 1700)
  for (let [x, z, w, h] of blocks) {
    build(x, h / 2, z, w * 2, h, w * 2, 0x49778b)
    build(x, h, z, w * 2 + 3, 10, w * 2 + 3, 0xe9e3cd)
    build(x, h + 10, z, w, 14, w, 0x698091)
    for (let y = 100; y < h; y += 23) build(x, y, z, w * 2 + 1, 6, w * 2 + 1, 0xdfedeb)
    glow(x + w, h * 0.6, z, 3, h * 0.76, w * 0.25, 0x93faff)
  }
  let cliffs = inst(scene, new T.DodecahedronGeometry(1), mat(0xffffff), 380)
  for (let i = -12; i <= 12; i++) {
    let x = i * 18,
      depth = 33 + x * x * 0.001
    cliffs(x, 302 - depth, 0, 46, depth + 16, 54, 0xb79b7d, r())
    cliffs(x, 305, 0, 36, 14 + r() * 7, 51, 0x719452, r())
  }
  for (let [x, z, w] of [
    [-1400, -500, 822],
    [680, -1700, 557],
    [1180, 1430, 578],
    [-900, 1980, 551],
    [-1550, 450, 645],
    [2350, -880, 460],
  ]) {
    for (let k = 0; k < 46; k++) {
      let a = r() * tau,
        d = w * (1 + r() * 0.16),
        u = x + d * Math.sin(a),
        v = z + d * Math.cos(a),
        h = ground(u, v)
      if (h > 2 && h < 125) cliffs(u, h - 17, v, 27 + r() * 30, 20 + r() * 30, 35, 0x947963, a)
    }
  }
  // Farol e porto
  for (let i = 0; i < 7; i++)
    build(895, 12 + i * 24, 2214, 48 - i * 3, 24, 48 - i * 3, i % 2 ? 0xb63822 : 0xe6e3cd)
  build(895, 171, 2214, 44, 9, 44, 0x29313b)
  glow(895, 186, 2214, 29, 22, 29, 0xffda78)
  build(895, 202, 2214, 36, 9, 36, 0x842a26)
  let boats = []
  for (let k = 0; k < 6; k++) {
    let a = group(scene, (-1) ** k * (230 + 173 * k), 0, 1910 + 97 * k)
    a.rotation.y = 0.21 * k
    boats.push(a)
    mesh(a, box, 0x1a3e51, 0, 2, 0, 19, 8, 60)
    mesh(a, box, 0xeeeada, 0, 9, 6, 14, 9, 24)
    mesh(a, box, 0x294766, 0, 12, 6, 15, 3, 25)
    mesh(a, box, 0xff9140, 0, 17, 8, 8, 5, 6)
  }

  build(0, 148, 1650, 1600, 16, 36, 0x313d4e)
  for (let s of [-1, 1]) {
    build(s * 404, 165, 1650, 25, 330, 45, 0xd3522b)
    for (let i = 0; i < 32; i++) {
      let x = s * (i * 25 + 8),
        h = 24 + 153 * (1 - Math.abs(i - 16) / 16) ** 2
      build(x, 154 + h / 2, 1650, 3, h, 4, 0xe07448)
      build(x, 154 + h, 1650, 27, 5, 5, 0xff8e44)
    }
  }
  for (let i = 0; i < 8; i++) {
    let p = spawn(i),
      l = (x, y, z, w, h, d, c, o = build) =>
        o(
          p.x + x * Math.cos(p.yaw) + z * Math.sin(p.yaw),
          p.y + y,
          p.z + z * Math.cos(p.yaw) - x * Math.sin(p.yaw),
          w,
          h,
          d,
          c,
          p.yaw,
        )
    for (let side of [-1, 1]) {
      for (let k = 0; k < 7; k++) {
        l(30 * side, 9, 35 - 11 * k, 2.5, 24, 2.5, 0x455667)
        l(28 * side, 14, 35 - 11 * k, 0.31, 10, 0.4, 0xaeffff, glow)
        l(30 * side, -2, 24 - 10 * k, 5, 2, 7, 0xf4ae2a)
      }
      for (let k = 0; k < 8; k++) l(side * (7 + k * 2), -2.89, -55, 1, 0.1, 14, 0xe9eae2)
      for (let k = 0; k < 7; k++) l(side * 23, -2.86, -62 - k * 37, 2, 0.12, 18, 0xe5aa45)
    }
    l(0, -64, 0, 98, 121, 164, 0x334759)
    l(0, -4, -118, 65, 2, 380, 0x405363)
    l(0, -3.13, -111, 43, 0.27, 358, 0x2a3c4b)
    for (let k = 0; k < 28; k++) {
      for (let s of [-1, 1]) l(s * 26, -2.91, 38 - k * 12, 1, 0.12, 8, k % 3 ? 0x85f7ff : 0xffcc50, glow)
      l(0, -2.92, -k * 11, 1, 0.1, 6, 0xf1dcaa)
    }
    for (let s of [-1, 1]) {
      l(35 * s, 11, 6, 3, 29, 86, 0x172737)
      l(32 * s, 4, 10, 2, 2, 74, 0xffbd52, glow)
    }
    l(0, 24, 6, 72, 3, 85, 0x172737)
    l(0, 10, 45, 70, 29, 3, 0x273244)
    for (let k = -3; k < 4; k++) l(k * 9, 22, 10, 1, 1, 66, 0xc4ffff, glow)
  }
  let dome = mesh(
    scene,
    new T.SphereGeometry(4000, 128, 64, 0, tau, 0, Math.PI / 2),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: T.BackSide,
      uniforms: { time: { value: 0 } },
      vertexShader:
        'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
      fragmentShader: `varying vec3 p;uniform float time;
 void main(){vec2 uv=vec2(atan(p.x,p.z)*31.51268,asin(clamp(p.y/4000.,0.,1.))*31.51);
 vec2 d=vec2(1.,1.73205);vec2 a=mod(uv,d)-d*.5,b=mod(uv-d*.5,d)-d*.5;
 vec2 g=abs(dot(a,a)<dot(b,b)?a:b);float h=max(dot(g,vec2(.5,.866)),g.x);
 float edge=smoothstep(.5-max(fwidth(h)*1.5,.009),.5,h);float k=1.-smoothstep(0.,1450.,distance(cameraPosition,p));
 gl_FragColor=vec4(.19,.91,1.,(.16+.61*k)*edge+.018+k*(.1+.07*sin(time*5.-uv.y*2.)));}`,
    }),
  )
  return (t, eye) => {
    for (let b of boats) {
      let { x, z } = b.position
      b.position.y = Math.sin(x * 0.012 + z * 0.007 - t) * 1.8 + Math.sin(x * 0.005 - z * 0.014 + t * 1.3)
      b.rotation.z = Math.sin(t + x) * 0.038
    }
    dome.material.uniforms.time.value = water.material.uniforms.time.value = t
    sky.position.copy(eye)
  }
}
export function crown(g) {
  let root = group(g),
    gold = lit(0xffc525)
  mesh(root, new T.CylinderGeometry(15, 12, 9, 20, 1, true), gold)
  for (let i = 0; i < 8; i++) {
    let a = (i * tau) / 8
    mesh(root, new T.ConeGeometry(7, 14, 4), gold, 14 * Math.sin(a), 9, 14 * Math.cos(a)).rotation.y = a
    mesh(root, sphere, lit(0xfffaad), 14 * Math.sin(a), 15, 14 * Math.cos(a), 1.8)
  }
  mesh(root, new T.TorusGeometry(13, 1.8, 6, 28), lit(0xfff59f), 0, -4, 0).rotation.x = 1.57
  return root
}
