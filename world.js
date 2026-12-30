import { cloudscape } from './cloudscape.js'
import { dress } from './service-art.js'
import { landscape } from './landscape.js'
import { cumulus } from './atmosphere.js'
import { ocean } from './ocean.js'
import { gunzipSync } from 'three/examples/jsm/libs/fflate.module.js'
export async function loadBay(loader) {
  const kit = {}
  const clouds = new T.TextureLoader().loadAsync('assets/bay/Cumulus.webp?v=060')
  await Promise.all(
    ['Baia', 'Ponte', 'Mata', 'Base', 'Workshop', 'Cidade', 'Relevo', 'Clouds3D'].map(async (name) => {
      const response = await fetch('assets/bay/' + name + '.bin?v=' + (name === 'Clouds3D' ? '0180' : '060'))
      if (!response.ok) throw Error('Baía / ' + name + ' ' + response.status)
      const buf = new Uint8Array(await response.arrayBuffer())
      const bytes = buf[0] === 31 ? gunzipSync(buf) : buf
      if (name === 'Clouds3D') {
        kit.volume = bytes
        return
      }
      const raw = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length)
      if (name === 'Relevo') {
        kit.relief = raw
        return
      }
      const { scene } = await loader.parseAsync(raw, '')
      scene.traverse((o) => {
        if (!o.isMesh) return
        kit[o.name] = o
        if (['BridgeLights', 'Lamp', 'Taxi'].includes(o.name))
          o.material = new T.MeshBasicMaterial({ vertexColors: true })
      })
    }),
  )
  kit.clouds = await clouds
  return kit
}
function woodland(scene, kit, shades) {
  // Rebuild only the instance lists when the viewer moves between forest sectors.
  const prototypes = ['Palm', 'Fir', 'Canopy', 'Grove', 'Distant0', 'Distant1']
  const trees = forest.map(([x, y, z, k, id], i) => {
    const species = y - k * 0.44 < 50 ? 0 : y - k * 0.44 > 220 ? 1 : i % 7 === 0 ? 3 : 2
    const m = new T.Matrix4()
      .makeRotationY(i * 2.39996)
      .scale(new V(k, k, k))
      .setPosition(x, y, z)
    const tint = new T.Color().setScalar((shades[id] || 1) * (0.78 + (0.42 * ((i * 37) % 71)) / 71))
    return { x, y, z, m, tint, species }
  })
  // Keep full detail close by. Partition far instances into bounded sectors
  // so the real view frustum (including XR head rotation) can skip entire hillsides.
  const batches = new Map()
  function reserve(i, tree) {
    const sector = i < 4 ? 'near' : Math.floor(tree.x / 1200) + ',' + Math.floor(tree.z / 1200)
    const key = i + '/' + sector
    let b = batches.get(key)
    if (!b) {
      b = { i, limit: 0, bounds: new T.Box3() }
      batches.set(key, b)
    }
    b.limit++
    b.bounds.expandByPoint(new V(tree.x, tree.y, tree.z))
    return b
  }
  for (const t of trees) {
    t.near = reserve(t.species, t)
    t.far = reserve(t.species === 1 ? 5 : 4, t)
  }
  for (const b of batches.values()) {
    const source = kit[prototypes[b.i]]
    b.mesh = new T.InstancedMesh(source.geometry, source.material, b.limit)
    b.mesh.boundingSphere = b.bounds.expandByScalar(40).getBoundingSphere(new T.Sphere())
    b.mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    scene.add(b.mesh)
  }
  const last = new V(1e6, 0, 0)
  return (eye) => {
    if (eye.distanceToSquared(last) < 42 ** 2) return
    last.copy(eye)
    for (const b of batches.values()) b.mesh.count = 0
    for (const t of trees) {
      const d = (eye.x - t.x) ** 2 + (eye.z - t.z) ** 2 + (eye.y - t.y) ** 2
      if (d > 4750 ** 2) continue
      const b = (d < 550 ** 2 ? t.near : t.far).mesh
      b.setMatrixAt(b.count, t.m)
      b.setColorAt(b.count++, t.tint)
    }
    for (const { mesh: b } of batches.values()) {
      b.visible = b.count > 0
      if (b.visible) {
        b.instanceMatrix.needsUpdate = true
        b.instanceColor.needsUpdate = true
      }
    }
  }
}
import * as T from 'three'
import { ships, forest, heights, spacing, stride, ground, blocks, spawn, rand, clamp, tau } from './sim.js'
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
export function world(scene, assets, lite = false) {
  const air = cloudscape(scene, assets.volume, lite),
    mistColor = new T.Color()
  dress(assets.Hangar)
  const sun = new T.DirectionalLight(0xffd89e, 3.2)
  sun.name = 'Sun'
  sun.position.set(320, 230, -890).multiplyScalar(5)
  Object.assign(sun.shadow.camera, {
    left: -3220,
    right: 3220,
    bottom: -2350,
    top: 2350,
    near: 40,
    far: 10100,
  })
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.mapSize.set(3072, 3072)
  sun.shadow.bias = -0.00011
  sun.shadow.normalBias = 1.45
  for (const [name, roughness, metalness] of [
    ['Suspenders', 0.34, 0.53],
    ['Road', 0.68, 0.22],
    ['Pylons', 0.45, 0.42],
    ['GlassCity', 0.22, 0.39],
    ['Skyline', 0.58, 0.14],
    ['Beacon', 0.49, 0.18],
    ['Hangar', 0.51, 0.26],
    ['Ship', 0.37, 0.31],
    ['Taxi', 0.89, 0.02],
  ]) {
    const o = assets[name]
    o.material = o.material.clone()
    Object.assign(o.material, { roughness, metalness })
    o.castShadow = name !== 'Ship'
    o.receiveShadow = true
  }
  const hemi = new T.HemisphereLight(0xa8ceff, 0x786979, 1.27),
    bay = group(scene)
  scene.add(sun, hemi)
  scene.background = new T.Color(0xaaccf6)
  scene.fog = new T.FogExp2(0xbac4e1, 0.00031)
  // Sky and ground radiance for glossy and diffuse reflections, once per visited arena.
  const environments = []
  function reflection(arena) {
    const [rim, water, zenith, nadir, green, blue] = [
      [0xffe6c4, 0x446375, 0x428de6, 0x092746, 0.72, 0.34],
      [0xe9faff, 0x92b5c9, 0x326ea9, 0x406882, 0.94, 1.08],
      [0xffae77, 0x985040, 0x523768, 0x2d2035, 0.39, 0.13],
    ][arena]
    const pixels = new Uint16Array(256 * 128 * 4)
    for (let i = 0; i < pixels.length / 4; i++) {
      let a = ((i % 256) / 256 - 0.5) * tau,
        h = (Math.floor(i / 256) / 128 - 0.5) * Math.PI,
        y = Math.sin(h),
        l = Math.max(0, (Math.cos(h) * (Math.cos(a) * 0.32 - Math.sin(a) * 0.89) + 0.23 * y) / 0.974)
      let c = new T.Color(y > 0 ? rim : water).lerp(
        new T.Color(y > 0 ? zenith : nadir),
        Math.sqrt(Math.abs(y)),
      )
      let light = 32 * l ** 540 + 1.6 * l ** 18
      ;[c.r + light, c.g + green * light, c.b + blue * light, 1].forEach(
        (v, j) => (pixels[i * 4 + j] = T.DataUtils.toHalfFloat(v)),
      )
    }
    let env = new T.DataTexture(pixels, 256, 128, T.RGBAFormat, T.HalfFloatType)
    env.mapping = T.EquirectangularReflectionMapping
    env.needsUpdate = true
    return env
  }
  scene.environmentIntensity = 0.72
  let r = rand(725),
    sky = mesh(
      scene,
      new T.SphereGeometry(11000, 48, 32),
      new T.ShaderMaterial({
        side: T.BackSide,
        depthWrite: false,
        uniforms: { ...air.uniforms, arena: { value: 0 }, time: { value: 0 } },
        vertexShader:
          'varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: `uniform vec4 front;uniform vec3 airTint; varying vec3 v;uniform float arena,time;
 float hash(vec2 p){return fract(sin(dot(p,vec2(37.13,85.21)))*2345.12);}
 float n(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);}
 void main(){
 vec3 d=normalize(v),sun=normalize(vec3(.32,.23,-.89));float h=max(d.y,0.),l=max(dot(d,sun),0.);
 vec3 gold=vec3(1.,.66,.29);
 vec3 horizon=mix(vec3(.85,.83,.91),vec3(1.,.75,.51),pow(l,5.));
 vec3 c=mix(horizon,vec3(.075,.39,.77),1.-exp(-3.7*h));
 if(arena>1.5){
   horizon=mix(vec3(.91,.39,.27),vec3(1.,.81,.42),pow(l,6.));
   c=mix(horizon,vec3(.122,.088,.244),1.-exp(-4.4*h));
   gold=vec3(1.,.49,.16);
 }else if(arena>.5){
   horizon=mix(vec3(.35,.71,.86),vec3(1.,.81,.77),pow(l,8.));
   c=mix(horizon,vec3(.018,.045,.17),1.-exp(-4.8*h));
   float ribbon=d.z+.19*sin(5.*d.x+.09*time)+.065*sin(d.x*14.+.18*time);
   float aurora=exp(-6.*abs(ribbon+.34))*(.35+.65*n(vec2(d.x*75.,time*.075)));
   c+=vec3(.04,.83,.54)*aurora*smoothstep(.08,.56,h);
 }
 // Offset and rotate successive octaves so there is no common lattice corner overhead.
 vec2 p=d.xz/(h+.18)*3.7+vec2(27.61,9.72);
 mat2 turn=mat2(.8,.6,-.6,.8);
 p+=.39*vec2(n(p+1.7),n(p+7.5));
 float f=.5*n(p);p=turn*p*2.17+3.3;
 f+=.26*n(p);p=turn*p*2.21+7.4;
 f+=.15*n(p)+.09*n(turn*p*2.34);
 float cloud=smoothstep(.50,.79,f)*smoothstep(.025,.34,h)*.36;
 c=mix(c,mix(horizon,vec3(1.,.98,.9),smoothstep(.56,.74,f)),cloud);
 if(h<.16){
 for(int i=0;i<3;i++){
 float t=float(i);
 vec2 a=d.xz*4.+t*94.;
 float ridge=.035-t*.024+.054*n(a+2.)+.029*n(a*3.+1.)+.019*n(a*8.+1.)+.005*n(a*24.+1.);
 vec3 rock=mix(vec3(.29,.43,.63),horizon,clamp(.66-.15*t+(.085-h)*3.,.05,.92));
 c=mix(c,rock,1.-smoothstep(ridge-.003,ridge,d.y));
 }
 }
 vec3 off=d-sun;
 float ray=n(off.xy*16./max(.001,length(off.xy)));
 c+=gold*((.29+.1*ray)*pow(l,9.)+.38*pow(l,110.)+.9*pow(l,1800.))+smoothstep(.99955,.99972,l);
 vec3 haze=arena>1.5?vec3(.84,.49,.38):arena>.5?vec3(.53,.76,.87):vec3(.65,.72,.82);
 c=mix(haze,c,smoothstep(-.063,.017,d.y)); c=mix(c,airTint,smoothstep(.03,.82,front.w));
 gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(vec4(c,1.)));}`,
      }),
    )
  // Let opaque geometry reject covered sky pixels before shading them.
  sky.renderOrder = 2
  const updateOcean = ocean(scene, air.uniforms),
    updateClouds = cumulus(scene, assets.clouds)
  const geo = new T.BufferGeometry()
  const raw = assets.relief,
    header = new Uint32Array(raw, 0, 2),
    data = new DataView(raw)
  const pos = new Float32Array(header[0] * 3),
    cols = [],
    shades = new Float32Array(heights.length)
  for (let i = 0; i < header[0]; i++) {
    let u = data.getUint16(8 + i * 8, true),
      v = data.getUint16(10 + i * 8, true)
    let x = u * spacing - 3600,
      z = v * spacing - 3600,
      h = data.getFloat32(12 + i * 8, true)
    pos.set([x, h, z], 3 * i)
    let shade = 1
    if (h > 0)
      for (let d = 16; d < 1200; d *= 1.19) {
        let y = ground(x + d * 0.32, z - d * 0.89) - h - 0.23 * d
        shade = Math.min(shade, 1 - 0.57 * clamp(y / (15 + d * 0.032), 0, 1))
      }
    shades[v * stride + u] = shade
    cols.push(shade, shade * 0.89 + 0.11, shade * 0.68 + 0.32)
  }
  const updateForest = woodland(bay, assets, shades)
  geo.setAttribute('position', new T.BufferAttribute(pos, 3))
  geo.setIndex(new T.BufferAttribute(new Uint16Array(raw, 8 + 8 * header[0], 3 * header[1]), 1))
  geo.computeVertexNormals()
  geo.setAttribute('color', new T.Float32BufferAttribute(cols, 3))
  let terrain = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, metalness: 0 })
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
  // Local occlusion baked once. No depth pass per eye.
  let ao = document.createElement('canvas')
  ao.width = ao.height = 1536
  const brush = ao.getContext('2d')
  brush.fillStyle = 'white'
  brush.fillRect(0, 0, 1536, 1536)
  brush.scale(1536 / 7200, 1536 / 7200)
  brush.translate(3600, 3600)
  brush.fillStyle = 'rgba(12,21,49,.36)'
  for (let [x, y, z, k] of forest) {
    brush.beginPath()
    brush.ellipse(x - k * 0.21, z + k * 0.56, k * 0.91, k * 1.44, 0.35, 0, tau)
    brush.fill()
  }
  brush.fillStyle = 'rgba(22,32,65,.49)'
  for (let [x, z, w, h] of blocks) {
    let length = Math.max(8, h - ground(x, z)) * 0.73
    brush.beginPath()
    brush.moveTo(x - w, z - w)
    brush.lineTo(x + w, z + w)
    brush.lineTo(x + w - 0.34 * length, z + w + length)
    brush.lineTo(x - w - 0.34 * length, z + w + length)
    brush.lineTo(x - w - 0.34 * length, z - w + length)
    brush.fill()
  }
  const shadowMapBay = new T.CanvasTexture(ao)
  shadowMapBay.flipY = false
  // Bake seamless normal detail in a height field. Oblique projections avoid missing terrain UVs.
  const normalBytes = new Uint8Array(256 * 256 * 4)
  const noiseAt = (x, y) => grain.image.data[4 * ((x & 255) + 256 * (y & 255))] / 255
  for (let i = 0; i < 65536; i++) {
    const x = i % 256,
      y = i >> 8
    const n = new V(
      noiseAt(x - 1, y) - noiseAt(x + 1, y),
      noiseAt(x, y - 1) - noiseAt(x, y + 1),
      1.1,
    ).normalize()
    normalBytes.set([127.5 * (1 + n.x), 127.5 * (1 + n.y), 127.5 * (1 + n.z), 255], 4 * i)
  }
  const stoneNormals = new T.DataTexture(normalBytes, 256, 256)
  stoneNormals.wrapS = stoneNormals.wrapT = T.RepeatWrapping
  stoneNormals.generateMipmaps = true
  stoneNormals.minFilter = T.LinearMipmapLinearFilter
  stoneNormals.magFilter = T.LinearFilter
  stoneNormals.needsUpdate = true
  terrain.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, air.uniforms)
    shader.uniforms.stoneNormals = { value: stoneNormals }
    shader.uniforms.bayShade = { value: shadowMapBay }
    shader.uniforms.grain = { value: grain }
    shader.vertexShader =
      'varying vec3 loc;varying float slopeY;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\n loc=position;slopeY=normal.y;',
      )
    shader.fragmentShader =
      'uniform sampler2D cloudShade;uniform vec4 front;varying vec3 loc;varying float slopeY;uniform sampler2D grain;uniform sampler2D bayShade;uniform sampler2D stoneNormals;\n' +
      shader.fragmentShader.replace(
        '#include <color_fragment>',
        `
 #include <color_fragment>
 // Oblique strata and cross-cutting gullies. No single projection parallel to a cliff.
 vec2 uv=mat2(.83,.56,-.56,.83)*loc.xz+loc.y*vec2(.079,.105);
 vec3 macro=texture2D(grain,uv/52900.).rgb;
 vec2 q=uv+(macro.gb-.5)*62.;
 vec3 hills=texture2D(grain,q/13900.).rgb;
 vec3 pebble=texture2D(grain,q/971.).rgb;
 vec3 moss=texture2D(grain,q/3960.).rgb*.48+macro*.22+hills*.3;
 vec2 face=vec2(loc.x+loc.z*.72,loc.z-loc.x*.65)+35.*macro.gb+.038*loc.y;
 float seam=texture2D(grain,face/7240.).g*.54+texture2D(grain,face/2510.).r*.29+texture2D(grain,face/830.).b*.17;
 float band=texture2D(grain,vec2((face.x-face.y)/18500.,(loc.y+14.*hills.x+loc.z*.075)/3120.)).r;
 float grit=pebble.r*.11+texture2D(grain,q/323.).r*.08-.095;
 float tint=smoothstep(.18,.88,seam*.63+band*.22+macro.r*.15+grit);
 vec3 stone=mix(vec3(.062,.079,.118),vec3(.53,.45,.35),tint);
 stone*=.66+.48*smoothstep(.25,.52,seam)+.16*band;
 float green=smoothstep(.34,.81,slopeY+(moss.r-.5)*.89+grit*.89);
 green=max(green,smoothstep(.60,.79,moss.g+grit)*.82);
 vec3 grass=mix(vec3(.012,.061,.045),vec3(.31,.47,.07),smoothstep(.21,.82,moss.b+grit));
 vec3 rock=mix(stone,grass,green);
 diffuseColor.rgb*=mix(vec3(.89,.63,.35),rock,smoothstep(1.,16.,loc.y+moss.g*9.))*(.82+pebble.b*.36);
 diffuseColor.rgb*=1.-texture2D(cloudShade,(loc.xz-front.xy)/9000.+.5).r*(.13+.24*front.z);
 diffuseColor.rgb*=texture2D(bayShade,loc.xz/7200.+.5).rgb;
 `,
      )
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <normal_fragment_maps>',
      `
      vec3 texN=texture2D(stoneNormals,face/1240.).rgb*2.-1.;
      vec3 detail=mat3(viewMatrix)*vec3(texN.x,texN.y,texN.x*.63-texN.y*.47);
      normal=normalize(normal+(detail-dot(detail,normal)*normal)*mix(.38,.14,green));
      roughnessFactor=mix(.69+.21*tint,.94,green);
    `,
    )
  }
  const reliefMesh = mesh(bay, geo, terrain)
  reliefMesh.castShadow = reliefMesh.receiveShadow = true
  assets.Arch.castShadow = assets.Arch.receiveShadow = true
  const facade = assets.GlassCity.material.clone()
  facade.onBeforeCompile = (shader) => {
    shader.vertexShader =
      'varying vec3 wp; varying vec3 norm;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\n wp=position;norm=normal;',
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
  assets.GlassCity.material = facade
  const arch = assets.Arch.geometry,
    baseTint = arch.getAttribute('color')
  for (let i = 0; i < baseTint.count; i++) {
    const k = 0.72 + baseTint.getX(i) * 0.55
    baseTint.setXYZ(i, k, k, k)
  }
  assets.Arch.material = terrain.clone()
  assets.Arch.material.side = T.DoubleSide
  assets.Arch.material.onBeforeCompile = terrain.onBeforeCompile
  bay.add(assets.Skyline, assets.GlassCity, assets.Arch)
  const bridge = group(bay, 0, 0, 1650)
  bridge.add(assets.Pylons, assets.Road, assets.Suspenders, assets.BridgeLights)
  const lighthouse = group(bay, 895, 0, 2214)
  lighthouse.add(assets.Beacon, assets.Lamp)
  const boats = ships.map(([x, z, t]) => {
    let b = assets.Ship.clone()
    bay.add(b)
    b.position.set(x, 0, z)
    b.rotation.y = t
    return b
  })
  for (let i = 0; i < 8; i++) {
    let p = spawn(i),
      hangar = group(scene, p.x, p.y, p.z)
    hangar.rotation.y = p.yaw
    hangar.add(assets.Hangar.clone(), assets.Taxi.clone())
  }
  let dome = mesh(
    scene,
    new T.SphereGeometry(4000, 128, 64, 0, tau, 0, Math.PI / 2),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      uniforms: { time: { value: 0 } },
      vertexShader:
        'varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
      fragmentShader: `varying vec3 p;uniform float time;
 void main(){vec3 dir=normalize(p);vec2 uv=48.*dir.xz/(1.+dir.y);
 vec2 d=vec2(1.,1.73205);vec2 a=mod(uv,d)-d*.5,b=mod(uv-d*.5,d)-d*.5;
 vec2 g=abs(dot(a,a)<dot(b,b)?a:b);float h=max(dot(g,vec2(.5,.866)),g.x);
 float edge=smoothstep(.5-max(fwidth(h)*1.5,.009),.5,h);float k=1.-smoothstep(0.,1450.,distance(cameraPosition,p));
 gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(vec4(length(p)<3950.?vec3(1.,.37,.17):vec3(.19,.91,1.),(.044+.68*k)*edge+.009+k*(.1+.07*sin(time*5.-uv.y*2.)))));}`,
    }),
  )
  dome.material.forceSinglePass = true
  let previous = -1
  const others = []
  return (t, eye, planes, fleet, shipTime, arena = 0, radius = 4000) => {
    if (previous !== arena) {
      previous = arena
      if (arena && !others[arena]) {
        others[arena] = landscape(arena, terrain)
        scene.add(others[arena])
      }
      bay.visible = !arena
      others.forEach((obj, i) => (obj.visible = arena === i))
      sun.userData.arena = arena
      scene.environment = environments[arena] ??= reflection(arena)
      hemi.groundColor.setHex([0x786979, 0x87adbd, 0xb05734][arena])
      sun.color.setHex([0xffd89e, 0xdcefff, 0xff9854][arena])
      hemi.color.setHex([0xa8ceff, 0x9bd8ff, 0xe2b2ef][arena])
      scene.fog.color.setHex([0xbac4e1, 0x9ac9e0, 0xc98a79][arena])
      scene.fog.density = [0.00031, 0.00027, 0.00033][arena]
      sky.material.uniforms.arena.value = arena
    }
    const clock = shipTime ?? t
    const inside = air.update(clock, eye, arena)
    scene.fog.density = [0.00031, 0.00027, 0.00033][arena] + inside * 0.008
    scene.fog.color
      .setHex([0xbac4e1, 0x9ac9e0, 0xc98a79][arena])
      .lerp(mistColor.copy(air.uniforms.airTint.value).convertSRGBToLinear(), inside)
    sun.intensity = 3.2 * (1 - 0.62 * inside)
    sky.material.uniforms.time.value = clock
    updateOcean(t, eye, boats, planes, fleet, shipTime, arena)
    updateClouds(clock, eye, arena, inside)
    dome.scale.setScalar(radius / 4000)
    dome.material.uniforms.time.value = t
    if (!arena) updateForest(eye)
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
