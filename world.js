import * as T from 'three'
import { ships, forest, heights, cells, stride, ground, blocks, spawn, rand, clamp, tau } from './sim.js'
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
  const sun = new T.DirectionalLight(0xffdfac, 3.05)
  sun.position.set(320, 230, -890)
  scene.add(sun, new T.HemisphereLight(0xbddcff, 0x86706a, 1.24))
  scene.background = new T.Color(0xaaccf6)
  scene.fog = new T.FogExp2(0xbac4e1, 0.00031)
  const pixels = new Uint16Array(256 * 128 * 4)
  for (let i = 0; i < pixels.length / 4; i++) {
    let a = ((i % 256) / 256 - 0.5) * tau,
      h = (Math.floor(i / 256) / 128 - 0.5) * Math.PI,
      y = Math.sin(h),
      l = Math.max(0, (Math.cos(h) * (Math.cos(a) * 0.32 - Math.sin(a) * 0.89) + 0.23 * y) / 0.974)
    let c = new T.Color(y > 0 ? 0xffe6c4 : 0x446375).lerp(
      new T.Color(y > 0 ? 0x428de6 : 0x092746),
      Math.sqrt(Math.abs(y)),
    )
    let light = 32 * l ** 540 + 1.6 * l ** 18
    ;[c.r + light, c.g + 0.72 * light, c.b + 0.34 * light, 1].forEach(
      (v, j) => (pixels[i * 4 + j] = T.DataUtils.toHalfFloat(v)),
    )
  }
  let env = new T.DataTexture(pixels, 256, 128, T.RGBAFormat, T.HalfFloatType)
  env.mapping = T.EquirectangularReflectionMapping
  env.needsUpdate = true
  scene.environment = env
  scene.environmentIntensity = 0.72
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
 void main(){
 vec3 d=normalize(v),sun=normalize(vec3(.32,.23,-.89));float h=max(d.y,0.),l=max(dot(d,sun),0.);
 vec3 gold=vec3(1.,.66,.29);
 vec3 horizon=mix(vec3(.85,.83,.91),vec3(1.,.75,.51),pow(l,5.));
 vec3 c=mix(horizon,vec3(.075,.39,.77),1.-exp(-3.7*h));
 vec2 p=d.xz/(h+.09)*1.8;
 float f=n(p)*.5+n(2.37*p)*.26+n(p*5.7)*.15+n(13.*p)*.09;
 float cloud=smoothstep(.45,.65,f)*smoothstep(.025,.21,h);
 c=mix(c,mix(vec3(.59,.67,.84)+gold*.17,vec3(1.,.98,.9),smoothstep(.46,.65,f)),cloud);
 float phi=atan(d.x,d.z);
 for(int i=0;i<3;i++){
 float t=float(i);
 float a=phi*18.+t*94.;
 float ridge=.088-t*.026+.084*n(vec2(a,2.))+.048*n(vec2(a*3.,1.))+.022*n(vec2(a*11.,1.))+.012*n(vec2(a*39.,1.));
 vec3 rock=mix(vec3(.29,.43,.63),horizon,clamp(.66-.15*t+(.085-h)*3.,.05,.92));
 c=mix(c,rock,1.-smoothstep(ridge-.003,ridge,d.y));
 }
 vec3 off=d-sun;
 float ray=n(vec2(atan(off.y,off.x)*16.,1.));
 c+=gold*((.29+.1*ray)*pow(l,9.)+.38*pow(l,110.)+.9*pow(l,1800.))+smoothstep(.99955,.99972,l);
 gl_FragColor=vec4(c,1.);}`,
      }),
    )
  sky.renderOrder = -2
  const coast = new T.DataTexture(
    Uint8Array.from(heights, (h) => clamp((h + 38) * 3, 0, 255)),
    stride,
    stride,
    T.RedFormat,
  )
  coast.magFilter = coast.minFilter = T.LinearFilter
  coast.needsUpdate = true
  let water = mesh(
    scene,
    new T.PlaneGeometry(19000, 19000, 96, 96),
    new T.ShaderMaterial({
      uniforms: { coast: { value: coast }, time: { value: 0 } },
      vertexShader:
        'varying vec3 v;uniform float time;void main(){v=(modelMatrix*vec4(position,1.)).xyz;float a=v.x*.012+v.z*.007-time;float b=v.x*.005-v.z*.014+time*1.3;gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);}',
      fragmentShader: `varying vec3 v;uniform float time;uniform sampler2D coast;
 void main(){vec2 p=v.xz;vec3 e=normalize(cameraPosition-v);float d=distance(cameraPosition,v);
 float a=sin(p.x*.22+sin(p.y*.16-time)+time)+.6*sin(p.y*.48+p.x*.12+time*1.6)+.38*cos(p.x*1.4-p.y*.7-time);
 vec3 N=normalize(vec3(a*.12,1.,.1*cos(p.x*.14+time+p.y*.13)));
 float f=pow(1.-max(0.,dot(e,N)),3.);
 float s=pow(max(0.,dot(reflect(-e,N),normalize(vec3(.32,.23,-.89)))),140.);
 float depth=texture2D(coast,p/7216.+.5).r;
 float bay=.5+.24*sin(p.x*.005+p.y*.002)+.14*cos(p.y*.009)+.04*a;
 vec3 c=mix(vec3(.018,.12,.28),vec3(.01,.49,.62),bay);
 c=mix(c,vec3(.15,.86,.79),smoothstep(.01,.43,depth+.02*a));
 float foam=smoothstep(.32,.46,depth+.038*a+.035*sin(time*2.+depth*62.));
 c=mix(c,vec3(.61,.74,.93),.71*f)+vec3(1.,.73,.39)*(1.3*s+.38*pow(s,.13))+foam*.66;
 gl_FragColor=vec4(mix(c,vec3(.64,.69,.82),smoothstep(430.,5300.,d)),1.);}`,
    }),
  )
  water.rotation.x = -Math.PI / 2
  const geo = new T.PlaneGeometry(7200, 7200, cells, cells)
  geo.rotateX(-Math.PI / 2)
  let pos = geo.attributes.position,
    cols = [],
    trees = inst(scene, new T.IcosahedronGeometry(1), mat(0xffffff), forest.length)
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i),
      z = pos.getZ(i),
      h = heights[i]
    pos.setY(i, h)
    let shade = 1
    if (h > 0)
      for (let d = 16; d < 1200; d *= 1.19) {
        let y = ground(x + d * 0.32, z - d * 0.89) - h - 0.23 * d
        shade = Math.min(shade, 1 - 0.57 * clamp(y / (15 + d * 0.032), 0, 1))
      }
    cols.push(shade, shade * 0.89 + 0.11, shade * 0.68 + 0.32)
  }
  for (let [u, y, v, k, i] of forest)
    trees(
      u,
      y,
      v,
      k * 0.85,
      k,
      k * 0.85,
      new T.Color([0x115052, 0x2e6b49, 0x598635, 0x7f9a40][Math.floor(r() * 4)]).multiplyScalar(cols[i * 3]),
      r() * 6,
    )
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
  let grain = new T.DataTexture(
    Uint8Array.from({ length: 256 * 256 * 4 }, () => r() * 255),
    256,
    256,
  )
  grain.wrapS = grain.wrapT = T.RepeatWrapping
  grain.magFilter = T.LinearFilter
  grain.minFilter = T.LinearMipmapLinearFilter
  grain.generateMipmaps = true
  grain.needsUpdate = true
  terrain.onBeforeCompile = (shader) => {
    shader.uniforms.grain = { value: grain }
    shader.vertexShader =
      'varying vec3 loc;varying float slopeY;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\n loc=position;slopeY=normal.y;',
      )
    shader.fragmentShader =
      'varying vec3 loc;varying float slopeY;uniform sampler2D grain;\n' +
      shader.fragmentShader.replace(
        '#include <color_fragment>',
        `
 #include <color_fragment>
 vec2 uv=(loc.xz+vec2(.38,.21)*loc.y)/256.;
 vec3 a=texture2D(grain,uv*.023).rgb*.48+texture2D(grain,uv*.1).rgb*.29+texture2D(grain,uv*.4).rgb*.15+texture2D(grain,uv*1.7).rgb*.08;
 float strata=texture2D(grain,vec2((loc.x+loc.z)*.00022,loc.y*.00052+a.x*.004)).r;
 float slope=smoothstep(.52,.9,slopeY+a.x*.35-.19);
 vec3 cliff=mix(vec3(.044,.054,.089),vec3(.68,.51,.36),smoothstep(.3,.83,a.y*.8+strata*.35));
 vec3 grass=mix(vec3(.014,.065,.039),vec3(.36,.53,.08),smoothstep(.2,.83,a.x));
 vec3 rock=mix(cliff,grass,slope);
 diffuseColor.rgb*=mix(vec3(.87,.68,.36),rock,smoothstep(2.,18.,loc.y+a.z*6.))*(.52+a.z);
 `,
      )
  }
  mesh(scene, geo, terrain)
  let build = inst(scene, box, mat(0xffffff), 3800),
    glow = inst(scene, box, lit(0xffffff), 1700)
  const facade = mat(0xffffff)
  facade.onBeforeCompile = (shader) => {
    shader.vertexShader =
      'varying vec3 wp; varying vec3 norm;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\n wp=(instanceMatrix*vec4(position,1.)).xyz;norm=normal;',
      )
    shader.fragmentShader =
      'varying vec3 wp;varying vec3 norm;\n' +
      shader.fragmentShader.replace(
        '#include <color_fragment>',
        `
 #include <color_fragment>
 vec3 eye=normalize(cameraPosition-wp);
 vec2 uv=vec2(dot(wp.xz,norm.zx),wp.y)/vec2(6.,8.);
 vec2 tile=fract(uv);
 float room=fract(sin(dot(floor(uv),vec2(64.7,16.52)))*5683.25);
 float edge=max(abs(tile.x-.5),abs(tile.y-.5));
 float glass=(1.-smoothstep(.32,.41,edge))*clamp(1.-length(fwidth(uv))*.32,0.,1.);
 vec2 wall=tile-vec2(dot(eye.xz,norm.zx),eye.y)*.38;
 float light=step(.62,room)*(.25+.75*step(max(abs(wall.x-.5),abs(wall.y-.5)),.4));
 diffuseColor.rgb=mix(diffuseColor.rgb,(vec3(.07,.18,.29)+vec3(1.9,1.,.27)*light)*(.6+room),glass);
 `,
      )
  }
  let tower = inst(scene, box, facade, 100)
  for (let [x, z, w, h] of blocks) {
    tower(x, h / 2, z, w * 2, h, w * 2, 0x243350)
    build(x, h, z, w * 2 + 3, 10, w * 2 + 3, 0xe9e3cd)
    build(x, h + 10, z, w, 14, w, 0x698091)
    for (let y = 100; y < h; y += 48) build(x, y, z, w * 2 + 1, 2, w * 2 + 1, 0xdadbea)
    glow(x + w, h * 0.6, z, 2, h * 0.76, 3, 0xffd694)
  }
  let arch = new T.BoxGeometry(504, 1, 102, 48, 1, 3),
    v = arch.attributes.position
  for (let i = 0; i < v.count; i++) v.setY(i, v.getY(i) > 0 ? 319 : 220 - v.getX(i) ** 2 * 0.0024)
  arch.computeVertexNormals()
  arch.setAttribute('color', new T.Float32BufferAttribute(new Array(v.count * 3).fill(0.81), 3))
  mesh(scene, arch, terrain)
  // Farol e porto
  for (let i = 0; i < 7; i++)
    build(895, 12 + i * 24, 2214, 48 - i * 3, 24, 48 - i * 3, i % 2 ? 0xb63822 : 0xe6e3cd)
  build(895, 171, 2214, 44, 9, 44, 0x29313b)
  glow(895, 186, 2214, 29, 22, 29, 0xffda78)
  build(895, 202, 2214, 36, 9, 36, 0x842a26)
  let boats = []
  for (let [x, z, t] of ships) {
    let a = group(scene, x, 0, z)
    a.rotation.y = t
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
 gl_FragColor=vec4(.19,.91,1.,(.067+.68*k)*edge+.018+k*(.1+.07*sin(time*5.-uv.y*2.)));}`,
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
