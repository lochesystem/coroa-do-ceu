import { terrainField, side, cell } from './arenas.js'
import { fleetAt, shipAt } from './patrol.js'
import { wakes } from './wake.js'
import * as T from 'three'
import { heights, stride, spacing, ships, rand, tau, clamp } from './sim.js'

// Heading, wavelength, amplitude and horizontal steepness. Sum of steepnesses < 1.
const swell = [
  [0.41, 148, 1.18, 0.21],
  [1.02, 83, 0.76, 0.19],
  [-0.29, 54, 0.49, 0.16],
  [1.83, 32, 0.31, 0.15],
  [0.64, 19, 0.19, 0.13],
].map(([a, l, h, s]) => {
  const k = tau / l
  return { x: Math.cos(a), z: Math.sin(a), k, h, s, w: Math.sqrt(9.81 * k) }
})
// Invert horizontal displacement to sample the surface at a fixed mooring.
export function level(x, z, t) {
  let u = x,
    v = z,
    h
  for (let i = 0; i < 4; i++) {
    let dx = 0,
      dz = 0
    h = 0
    for (let a of swell) {
      const p = (u * a.x + v * a.z) * a.k - t * a.w,
        c = (a.s / a.k) * Math.cos(p)
      dx += a.x * c
      dz += a.z * c
      h += a.h * Math.sin(p)
    }
    u = x - dx
    v = z - dz
  }
  return h
}
function coastMap(heights, stride, spacing) {
  // Two-pass chamfer distance, including partial cells on the waterline.
  const dist = Float32Array.from(heights, (h) => (h >= 0 ? 0 : 450))
  for (let step of [1, -1]) {
    for (let i = step > 0 ? 0 : dist.length - 1; i >= 0 && i < dist.length; i += step) {
      if (!dist[i]) continue
      for (let n of [1, stride, stride - 1, stride + 1]) {
        let j = i - n * step
        if (j < 0 || j >= dist.length || Math.abs((j % stride) - (i % stride)) > 1) continue
        let f = heights[j] > 0 ? heights[i] / (heights[i] - heights[j]) : 1
        dist[i] = Math.min(dist[i], dist[j] + f * spacing * (n === 1 || n === stride ? 1 : Math.SQRT2))
      }
    }
  }
  const data = new Uint8Array(dist.length * 4)
  dist.forEach((d, i) => {
    data[4 * i] = clamp(128 - heights[i] * 3, 0, 255)
    data[4 * i + 1] = Math.min(255, d * 0.6)
    data[4 * i + 2] = Math.min(255, d * 4)
  })
  const tex = new T.DataTexture(data, stride, stride)
  tex.magFilter = tex.minFilter = T.LinearFilter
  tex.needsUpdate = true
  return tex
}
// Bake seamless slopes and foam breakup once. Mipmaps keep distant ripples stable.
function detailMap() {
  const n = 256,
    r = rand(822),
    field = new Float32Array(n * n),
    data = new Uint8Array(n * n * 4)
  for (let m = 4; m <= 128; m *= 2) {
    let v = Float32Array.from({ length: m * m }, () => r() - 0.5)
    for (let j = 0; j < n; j++)
      for (let i = 0; i < n; i++) {
        const u = (i * m) / n,
          w = (j * m) / n,
          x = Math.floor(u),
          y = Math.floor(w),
          a = u - x,
          b = w - y,
          f = a * a * (3 - 2 * a),
          g = b * b * (3 - 2 * b),
          X = (x + 1) % m,
          Y = (y + 1) % m
        field[j * n + i] +=
          ((1 - g) * ((1 - f) * v[y * m + x] + f * v[y * m + X]) +
            g * ((1 - f) * v[Y * m + x] + f * v[Y * m + X])) *
          (4 / m) ** 0.62
      }
  }
  const at = (x, y) => field[(x & 255) + 256 * (y & 255)]
  for (let i = 0; i < n * n; i++) {
    let x = i % 256,
      y = i >> 8
    data[i * 4] = clamp(128 + 820 * (at(x + 1, y) - at(x - 1, y)), 0, 255)
    data[i * 4 + 1] = clamp(128 + 820 * (at(x, y + 1) - at(x, y - 1)), 0, 255)
    data[i * 4 + 2] = clamp(128 + field[i] * 178, 0, 255)
    data[i * 4 + 3] = clamp(128 + 550 * (at(x, y) - at(x + 4, y + 3)), 0, 255)
  }
  let tex = new T.DataTexture(data, n, n)
  tex.wrapS = tex.wrapT = T.RepeatWrapping
  tex.generateMipmaps = true
  tex.magFilter = T.LinearFilter
  tex.minFilter = T.LinearMipMapLinearFilter
  tex.needsUpdate = true
  return tex
}
const vertexShader = `
#ifdef WAKE
attribute vec2 spray;
varying vec2 jet;
#endif
uniform float time;
uniform vec2 centre;
varying vec3 worldPos,normalSea;
varying float compression;
void wave(vec2 dir,float k,float a,float s,float speed,vec2 p,inout vec3 v,inout vec3 dx,inout vec3 dz){
 float att=1.-smoothstep(42.+39./k,124.+79./k,length(p-centre));
 a*=att;s*=att;
 float phase=k*dot(dir,p)-speed*time;
 float c=cos(phase),h=sin(phase);
 v+=vec3(dir.x*s/k*c,a*h,dir.y*s/k*c);
 vec3 slope=vec3(-dir.x*s*h,a*k*c,-dir.y*s*h);
 dx+=slope*dir.x;dz+=slope*dir.y;
}
void main(){
 #ifdef WAKE
 vec2 p=position.xy;
 jet=spray;
 #else
 vec2 p=position.xy+centre;
 #endif
 vec3 v=vec3(p.x,0.,p.y),dx=vec3(1.,0.,0.),dz=vec3(0.,0.,1.);
 ${swell.map(({ x, z, k, h, s, w }) => 'wave(vec2(' + x + ',' + z + '),' + [k, h, s, w].join(',') + ',p,v,dx,dz);').join('\n')}
 float fade=1.-smoothstep(320.,970.,length(p-centre));
 worldPos=mix(vec3(p.x,0.,p.y),v,fade);
 #ifdef WAKE
 worldPos.y+=position.z;
 #endif
 normalSea=mix(vec3(0.,1.,0.),cross(dz,dx),fade);
 compression=fade*(1.-(dx.x*dz.z-dx.z*dz.x));
 gl_Position=projectionMatrix*viewMatrix*vec4(worldPos,1.);
}`
const fragmentShader = `
uniform sampler2D cloudShade;uniform vec4 front;uniform vec3 airTint;uniform sampler2D coast,detail;uniform float arena;
uniform float time;
uniform vec4 vessels[6];
uniform vec2 washData[6];
varying vec3 worldPos,normalSea;
varying float compression;
void main(){
 vec2 p=worldPos.xz;
 vec3 E=cameraPosition-worldPos;
 float d=length(E);E=normalize(E);
 vec3 S=normalize(vec3(.32,.23,-.89));
 vec4 bank=texture2D(coast,p/(arena>.5?7224.:7216.)+.5);
 vec4 bed=texture2D(detail,p/931.);
 vec4 large=texture2D(detail,p/369.-time*vec2(.012,.005));
 vec4 mid=texture2D(detail,vec2(.81*p.x+.59*p.y,.81*p.y-.59*p.x)/119.-vec2(.021,-.009)*time);
 vec4 fine=texture2D(detail,p/39.+vec2(.008,-.028)*time);
 vec2 slope=(large.rg-.5)*.19+(mid.rg-.5)*.24+(fine.rg-.5)*.26;
 vec3 N=normalize(normalSea+vec3(slope.x,0.,slope.y));
 float breakup=mid.a*.42+fine.a*.36+large.b*.22;
 float grain=breakup-.5;
 float dist=bank.g*425.;
 float nearShore=bank.b*63.75;
 float depth=max(0.,(bank.r*255.-128.)/3.);
 float shelf=max(.25,dist*(.087+.09*bed.b)+depth*.108+worldPos.y*.47+4.*(large.b-.5));
 vec3 transmit=exp(-shelf*vec3(.164,.056,.039));
 vec3 deep=vec3(.015,.162,.296)+vec3(.01,.135,.153)*bed.b;
 vec3 water=mix(deep,vec3(.39,.94,.84),transmit);
 water+=vec3(.0,.12,.10)*transmit.g*(bed.a+mid.b-1.);
 water+=vec3(.01,.22,.18)*(compression+.6*large.b-.25)+vec3(.02,.145,.14)*dot(N.xz,S.xz);
 vec3 refl=reflect(-E,N);
 float facing=clamp(dot(N,E),0.,1.);
 float fresnel=.045+.84*pow(1.-facing,4.);
 float sun=max(0.,dot(refl,S));
 vec3 gold=vec3(1.,.714,.39);
 vec3 sky=mix(vec3(.67,.79,.93),vec3(.1,.43,.79),smoothstep(.0,.68,abs(refl.y)))+gold*.43*pow(sun,9.);
 float shadow=(1.-smoothstep(15.,31.,abs(p.y-1795.)))*(1.-smoothstep(740.,800.,abs(p.x+54.)));
 vec2 base=vec2(abs(p.x)-404.,p.y-1650.);
 shadow=max(shadow,(1.-smoothstep(15.,32.,abs(abs(p.x+.35*clamp(base.y,0.,340.))-404.)))*(1.-smoothstep(0.,340.,abs(base.y))));
 // Intersect reflected rays with the principal silhouettes instead of rendering a second scene.
 float rz=(1650.-p.y)/(abs(refl.z)<.001?.001:refl.z);
 float bridgeX=abs(p.x+rz*refl.x),bridgeY=rz*refl.y;
 float tower=1.-smoothstep(17.,28.,abs(bridgeX-404.));
 float deck=(1.-smoothstep(12.,25.,abs(bridgeY-148.)))*(1.-smoothstep(760.,800.,bridgeX));
 float iron=max(tower*(1.-smoothstep(310.,340.,bridgeY)),deck)*step(0.,rz)*step(0.,bridgeY);
 float contact=0.;
 float wall=min(length(base*vec2(1.33,1.))-42.,length(p-vec2(895.,2214.))-32.);
 float propWash=0.;
 if(arena<.5&&p.y>520.&&p.y<3200.&&abs(p.x)<2200.){
 for(int i=0;i<6;i++){
 vec4 ship=vessels[i];
 vec2 q=p-ship.xy;
 if(max(abs(q.x),abs(q.y))>194.)continue;
 vec2 local=vec2(dot(q,vec2(ship.w,-ship.z)),dot(q,ship.zw));
 vec2 edge=vec2(abs(local.x)-6.+.43*max(0.,-local.y-11.),abs(local.y)-25.);
 float hull=length(max(edge,0.))+min(0.,max(edge.x,edge.y))-2.;
 // Expanding bow wave and curved propeller tracks, broken up by the sea texture.
 vec2 washInfo=washData[i];
 if(washInfo.x>0. && local.y > -30.){
   float aft=max(0.,local.y-28.);
   float x=abs(local.x-washInfo.y*aft*aft+(mid.b-.5)*(1.+.04*aft));
   float spread=1.+.027*aft;
   float arm=abs(x-(5.+(local.y+25.)*.205));
   float bow=(1.-smoothstep(.3,3.3*spread,arm))*smoothstep(-30.,-12.,local.y);
   float screws=(1.-smoothstep(1.,5.5*spread,abs(x-3.2-.034*aft)))*smoothstep(23.,32.,local.y);
   float fan=(1.-smoothstep(5.,10.+.19*aft,x))*smoothstep(28.,40.,local.y);
   float fade=1.-smoothstep(10.,washInfo.x*9.5,aft);
   propWash=max(propWash,fade*(.76*bow+.84*screws+.32*fan));
 }
 contact=max(contact,1.-smoothstep(.0,5.5,hull));
 hull=hull*2.2+6.*mid.b;
 wall=min(wall,hull);
 shadow=max(shadow,1.-smoothstep(1.,13.,hull));
 }}
 if(arena>.5){
   wall=5000.;iron=0.;shadow=0.;
   if(arena>1.5){
     water=water*vec3(.69,.32,.45)+vec3(.09,.018,.026);
     sky=mix(vec3(.91,.39,.27),vec3(.122,.088,.244),smoothstep(0.,.73,abs(refl.y)));
     gold=vec3(1.,.43,.13);
   }else{
     water=water*vec3(.56,.83,.96);
     sky=mix(vec3(.53,.83,.95),vec3(.028,.155,.34),smoothstep(0.,.68,abs(refl.y)));
     gold=vec3(.93,.89,.82);
   }
 }
 sky=mix(sky,vec3(.39,.133,.09),iron*.85);
 float shore=min(nearShore,wall);
 float wash=shore+3.*(large.b-.5)+worldPos.y*1.25;
 float swash=1.-smoothstep(2.,10.,wash+sin(1.26*time+large.b*6.)*2.5);
 swash+=.48*(1.-smoothstep(.0,3.8,abs(wash-14.+3.*sin(time*.84+mid.b*4.))));
 float crest=smoothstep(.285,.485,compression+.18*(mid.b-.5)+grain*.49);
 float froth=max(crest,swash);
 float lace=texture2D(detail,p/13.-.023*time).a;
 float foam=clamp(.16*froth+smoothstep(.26,.84,froth+grain*1.92+(lace-.5)*.66)*.79,0.,1.)*(1.-contact*.84);
 foam=max(foam,min(.96,propWash*(.53+lace*.67+grain*1.8)));
 water+=vec3(.03,.25,.23)*propWash;
 vec3 color=mix(water,sky,fresnel);
 color+=(1.-iron*.89)*gold*(.24*pow(sun,24.)+.53*pow(sun,168.)+2.3*pow(sun,1080.));
 color=mix(color,vec3(.82,.975,1.)+grain*.18,foam);
 color=mix(color,vec3(.015,.066,.107),contact*.8);
 color*=1.-shadow*.41;
 color*=1.-texture2D(cloudShade,(p-front.xy)/9000.+.5).r*(.12+.23*front.z);
 color=mix(color,airTint,1.-exp(-pow(.008*d*front.w,2.)));
 gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(vec4(mix(color,arena>1.5?vec3(.84,.49,.38):arena>.5?vec3(.53,.76,.87):vec3(.65,.72,.82),smoothstep(530.,4680.,d)),1.)));
}`
export function ocean(scene, air = {}) {
  // Keep the fine part of the grid under the viewer, shared by both eyes.
  function surfaceGrid(size) {
    const grid = new T.PlaneGeometry(2, 2, size, size),
      pos = grid.attributes.position
    function grow(v) {
      return v * 242 + v ** 7 * 1190 + v ** 21 * 8500
    }
    for (let i = 0; i < pos.count; i++) pos.setXY(i, grow(pos.getX(i)), grow(pos.getY(i)))
    return grid
  }
  const grid = surfaceGrid(192),
    highAltitude = surfaceGrid(96)
  const coasts = [coastMap(heights, stride, spacing)]
  const uniforms = {
    ...air,
    arena: { value: 0 },
    time: { value: 0 },
    centre: { value: new T.Vector2() },
    coast: { value: coasts[0] },
    detail: { value: detailMap() },
    washData: { value: ships.map(() => new T.Vector2()) },
    vessels: { value: ships.map(([x, z, a]) => new T.Vector4(x, z, Math.sin(a), Math.cos(a))) },
  }
  const surface = new T.Mesh(
    grid,
    new T.ShaderMaterial({ uniforms, vertexShader, fragmentShader, side: T.DoubleSide }),
  )
  surface.frustumCulled = false
  scene.add(surface)
  const wake = wakes(scene, uniforms, vertexShader)
  return (t, eye, boats, planes, fleet = fleetAt(t), shipTime = t, arena = 0) => {
    // Keep the full wave grid for strafing. Hysteresis prevents flicker in climbs.
    if (eye.y > 420) surface.geometry = highAltitude
    if (eye.y < 350) surface.geometry = grid
    uniforms.arena.value = arena
    uniforms.coast.value = coasts[arena] ??= coastMap(terrainField(arena), side, cell)
    if (planes !== undefined) wake(planes, t, level)
    uniforms.time.value = t
    uniforms.centre.value.set(eye.x, eye.z)
    if (arena) return
    boats.forEach((b, i) => {
      const [x, z, a, speed = 0] = fleet[i],
        s = Math.sin(a),
        c = Math.cos(a)
      uniforms.vessels.value[i].set(x, z, s, c)
      const wash = uniforms.washData.value[i]
      if (speed) {
        const [px, pz, pa] = shipAt(i, shipTime - 6)
        const lateral = (px + 28 * Math.sin(pa) - x) * c - (pz + 28 * Math.cos(pa) - z) * s
        wash.set(speed, clamp(lateral / (6 * speed) ** 2, -0.005, 0.005))
      } else wash.set(0, 0)
      const bow = level(x - 23 * s, z - 23 * c, t),
        aft = level(x + 23 * s, z + 23 * c, t)
      const port = level(x - 8 * c, z + 8 * s, t),
        star = level(x + 8 * c, z - 8 * s, t)
      b.position.set(x, (bow + aft + port + star) * 0.25, z)
      b.rotation.set(Math.atan((bow - aft) / 46), a, Math.atan((star - port) / 16), 'YXZ')
    })
  }
}
