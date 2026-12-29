import { gunzipSync } from 'three/examples/jsm/libs/fflate.module.js'
export async function loadBay(loader) {
  const kit = {}
  await Promise.all(
    ['Baia', 'Ponte', 'Mata', 'Base', 'Cidade', 'Relevo'].map(async (name) => {
      const response = await fetch('assets/bay/' + name + '.bin?v=040')
      if (!response.ok) throw Error('Baía / ' + name + ' ' + response.status)
      const buf = new Uint8Array(await response.arrayBuffer())
      const bytes = buf[0] === 31 ? gunzipSync(buf) : buf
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
  const batches = prototypes.map((key, i) => {
    const mesh = new T.InstancedMesh(
      kit[key].geometry,
      kit[key].material,
      trees.filter((t) => (i < 4 ? t.species === i : i === 5 ? t.species === 1 : t.species !== 1)).length,
    )
    mesh.frustumCulled = false
    scene.add(mesh)
    return mesh
  })
  const last = new V(1e6, 0, 0)
  return (eye) => {
    if (eye.distanceToSquared(last) < 42 ** 2) return
    last.copy(eye)
    for (const b of batches) b.count = 0
    for (const t of trees) {
      const d = (eye.x - t.x) ** 2 + (eye.z - t.z) ** 2 + (eye.y - t.y) ** 2
      if (d > 4750 ** 2) continue
      const b = batches[d < 550 ** 2 ? t.species : t.species === 1 ? 5 : 4]
      b.setMatrixAt(b.count, t.m)
      b.setColorAt(b.count++, t.tint)
    }
    for (const b of batches) {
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
export function world(scene, assets) {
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
 vec2 q=p+vec2(6.*sin(.066*p.y+.013*p.x+time*.18),9.*cos(.08*p.x+.016*p.y+time*.24));
 float a=sin(q.x*.22+sin(q.y*.16-time)+time)+.6*sin(q.y*.48+q.x*.12+time*1.6)+.38*cos(q.x*1.4-q.y*.7-time);
 a*=1.-.68*smoothstep(300.,2300.,d);
 vec3 N=normalize(vec3(a*.12,1.,.1*cos(q.x*.14+time+q.y*.13)));
 float f=pow(1.-max(0.,dot(e,N)),3.);
 float s=pow(max(0.,dot(reflect(-e,N),normalize(vec3(.32,.23,-.89)))),140.);
 float depth=texture2D(coast,p/7216.+.5).r;
 float bay=.44+.24*sin(p.x*.005+p.y*.002)+.14*cos(p.y*.009)+.04*a;
 vec3 c=mix(vec3(.018,.12,.28),vec3(.01,.49,.62),bay);
 c=mix(c,vec3(.15,.86,.79),smoothstep(.01,.43,depth+.02*a));
 float foam=smoothstep(.32,.46,depth+.038*a+.035*sin(time*2.+depth*62.));
 c=mix(c,vec3(.61,.74,.93),.71*f)+vec3(1.,.73,.39)*(1.3*s+.38*pow(s,.13))+foam*.66;
 float shadow=(1.-smoothstep(18.,29.,abs(p.y-1795.)))*(1.-smoothstep(740.,800.,abs(p.x+54.)));
 float pier=abs(abs(p.x)-404.);
 shadow=max(shadow,(1.-smoothstep(18.,27.,pier))*(1.-smoothstep(0.,320.,abs(p.y-1680.))));
 float wake=abs(length((p-vec2(404.*sign(p.x),1650.))*vec2(1.33,1.))-42.);
 c*=1.-shadow*.46;
 c+=vec3(.6,.77,.76)*(1.-smoothstep(0.,9.,wake))*(.45+.15*a);
 gl_FragColor=vec4(mix(c,vec3(.64,.69,.82),smoothstep(430.,5300.,d)),1.);}`,
    }),
  )
  water.rotation.x = -Math.PI / 2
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
  const updateForest = woodland(scene, assets, shades)
  geo.setAttribute('position', new T.BufferAttribute(pos, 3))
  geo.setIndex(new T.BufferAttribute(new Uint16Array(raw, 8 + 8 * header[0], 3 * header[1]), 1))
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
  terrain.onBeforeCompile = (shader) => {
    shader.uniforms.bayShade = { value: shadowMapBay }
    shader.uniforms.grain = { value: grain }
    shader.vertexShader =
      'varying vec3 loc;varying float slopeY;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\n loc=position;slopeY=normal.y;',
      )
    shader.fragmentShader =
      'varying vec3 loc;varying float slopeY;uniform sampler2D grain;uniform sampler2D bayShade;\n' +
      shader.fragmentShader.replace(
        '#include <color_fragment>',
        `
 #include <color_fragment>
 vec2 uv=(loc.xz+vec2(.38,.21)*loc.y)/256.;
 vec3 a=texture2D(grain,uv*.023).rgb*.48+texture2D(grain,uv*.1).rgb*.29+texture2D(grain,uv*.4).rgb*.15+texture2D(grain,uv*1.7).rgb*.08;
 float strata=texture2D(grain,vec2((loc.x+loc.z)*.00022,loc.y*.00052+a.x*.004)).r;
 float vein=texture2D(grain,(loc.xz+vec2(a.y*8.,loc.y*.21))/2580.).g;
 float lines=sin(loc.y*.37+loc.x*.032+3.*a.x+vein);
 float split=smoothstep(.1,.29,vein);
 float slope=smoothstep(.52,.9,slopeY+a.x*.35-.19);
 vec3 cliff=mix(vec3(.064,.062,.081),vec3(.65,.46,.29),smoothstep(.21,.82,a.y*.61+strata*.24+vein*.18+.06*lines));
 vec3 grass=mix(vec3(.014,.065,.039),vec3(.36,.53,.08),smoothstep(.2,.83,a.x));
 vec3 rock=mix(cliff*(.63+.37*split),grass,max(slope,smoothstep(.37,.77,slopeY)*smoothstep(.52,.71,a.r)*.89));
 diffuseColor.rgb*=mix(vec3(.87,.68,.36),rock,smoothstep(2.,18.,loc.y+a.z*6.))*(.52+a.z);
 diffuseColor.rgb*=texture2D(bayShade,loc.xz/7200.+.5).rgb;
 `,
      )
  }
  mesh(scene, geo, terrain)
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
  scene.add(assets.Skyline, assets.GlassCity, assets.Arch)
  const bridge = group(scene, 0, 0, 1650)
  bridge.add(assets.Pylons, assets.Road, assets.Suspenders, assets.BridgeLights)
  const lighthouse = group(scene, 895, 0, 2214)
  lighthouse.add(assets.Beacon, assets.Lamp)
  const boats = ships.map(([x, z, t]) => {
    let b = assets.Ship.clone()
    scene.add(b)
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
    updateForest(eye)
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
