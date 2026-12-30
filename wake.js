import * as T from 'three'
import { ground, dir } from './sim.js'

const smooth = T.MathUtils.smoothstep
export function pressure(p, sea, arena = 0) {
  if (p.dead || p.out || p.y > 65 || p.speed < 85 || ground(p.x, p.z, arena) > 0) return 0
  const h = Math.max(0, p.y - sea)
  return (1 - smooth(h, 4, 57)) * smooth(p.speed, 85, 293)
}

// Each pair of sheets follows the actual flight path. Sample the same sea
// displacement as the water grid, including the distance fade in both eyes.
export function wakes(scene, uniforms, seaVertex) {
  const steps = 46,
    columns = 8,
    limit = 8 * steps * columns * 2
  const geometry = new T.BufferGeometry()
  const pos = new T.BufferAttribute(new Float32Array(limit * 3), 3)
  const spray = new T.BufferAttribute(new Float32Array(limit * 2), 2)
  geometry.setAttribute('position', pos.setUsage(T.DynamicDrawUsage))
  geometry.setAttribute('spray', spray.setUsage(T.DynamicDrawUsage))
  geometry.setIndex(new T.BufferAttribute(new Uint16Array(limit * 6), 1).setUsage(T.DynamicDrawUsage))
  const material = new T.ShaderMaterial({
    uniforms,
    transparent: true,
    side: T.DoubleSide,
    depthWrite: false,
    defines: { WAKE: 1 },
    vertexShader: seaVertex,
    fragmentShader: `
      varying vec2 jet;
      varying vec3 worldPos;
      uniform sampler2D detail,coast;
      uniform float time;
      void main(){
        vec2 p=worldPos.xz;
        vec4 n=texture2D(detail,p*.042+vec2(.15,-.08)*time);
        vec4 f=texture2D(detail,p*.16-time*.12);
        float strength=jet.y;
        float v=jet.x+.065*(n.b-.5);
        float ridge=exp(-abs(v-.43)*8.);
        float body=smoothstep(.0,.22,v)*(1.-smoothstep(.45,1.,v));
        float mist=smoothstep(.55,.76,v)*(1.-smoothstep(.76,1.,v));
        float breakup=smoothstep(.20,.86,.5*n.b+.36*f.a+.25*f.b);
        float wet=smoothstep(.496,.55,texture2D(coast,(p+3600.)/7200.).r);
        float foam=(ridge*.54+body*(.1+.78*breakup)+mist*breakup*.39)*smoothstep(.0,.19,v)*(1.-smoothstep(.68,.97,v));
        vec3 color=mix(vec3(.22,.72,.79),vec3(.96,1.,1.),clamp(.68*breakup+ridge+.4*mist,0.,1.));
        gl_FragColor=vec4(color,clamp(foam*strength*wet,0.,.94));
        #include <colorspace_fragment>
      }`,
  })
  const wake = new T.Mesh(geometry, material)
  wake.frustumCulled = false
  wake.visible = false
  scene.add(wake)
  const mist = sprayCloud(scene, uniforms)
  const paths = Array.from({ length: 8 }, () => [])
  const band = [0, 0.18, 0.33, 0.43, 0.53, 0.66, 0.81, 1]
  let last = -1
  return (planes, time, level) => {
    if (!planes || time < last || time - last > 0.2) for (const path of paths) path.length = 0
    last = time
    wake.visible = false
    if (!planes) {
      mist.flush()
      return
    }
    let count = 0,
      used = 0
    const index = geometry.index.array
    for (const p of planes) {
      const path = paths[p.i]
      while (path.length && time - path[0].t > 1.45) path.shift()
      const strength = pressure(p, p.y < 65 ? level(p.x, p.z, time) : 0, uniforms.arena?.value)
      let head = path.at(-1)
      if (strength > 0.005) {
        const forward = dir(p).setY(0)
        if (forward.lengthSq() > 0.12) {
          forward.normalize()
          const point = {
            x: p.x + forward.x * 9,
            z: p.z + forward.z * 9,
            dx: -forward.z,
            dz: forward.x,
            t: time,
            s: strength,
          }
          if (head && Math.hypot(point.x - head.x, point.z - head.z) > Math.max(65, p.speed * 0.18))
            path.length = 0
          if (path.length < 2 || time - path.at(-2).t >= 0.035) path.push(point)
          else path[path.length - 1] = point
          if (path.length > steps) path.shift()
        }
      }
      if (path.length < 2) continue
      for (const side of [-1, 1]) {
        let prev
        for (const a of path) {
          const age = time - a.t,
            reach = Math.sqrt(age),
            s = a.s
          const center = 2.8 + reach * (8 + 14 * s),
            width = 2.4 + reach * (6 + 10 * s)
          const height = (1 - Math.exp(-age * 23)) * Math.exp(-age * 3.7) * s * 12
          const opacity = Math.sqrt(s) * (1 - smooth(age, 0.16, 1.45)) * smooth(age, 0, 0.07)
          if (age < 0.67 && Math.hypot(a.x - uniforms.centre.value.x, a.z - uniforms.centre.value.y) < 650) {
            const sea = level(a.x, a.z, time)
            const seed = Math.abs(Math.sin(Math.floor(a.t * 23) * 373 + side * 17) * 9001)
            for (let j = 0; j < 15; j++) {
              const u = (seed * (j + 1) * 1.73) % 1,
                v = (seed * (j + 4) * 7.31) % 1
              const w = side * (center + (u - 0.25) * (3 + reach * 10))
              const y = sea + height * (0.23 + v) * (0.5 + 0.5 * u) + s * (0.27 + u * 0.86)
              const r = j < 6 ? (2.35 + v * 3.7 + reach * 2) * (0.4 + 0.6 * s) : 0.12 + 0.31 * v
              const offset = (v - 0.5) * 9
              mist.emit(
                a.x + a.dx * w + a.dz * offset,
                y,
                a.z + a.dz * w - a.dx * offset,
                r,
                Math.sqrt(s) * (1 - smooth(age, 0.08, 0.56)) * (j < 6 ? 0.24 : 0.96),
                u,
              )
            }
          }
          if (prev && a.t - prev.t < 0.16) {
            for (let k = 0; k < columns - 1; k++) {
              const j = count - columns + k
              index[used++] = j
              index[used++] = j + columns
              index[used++] = j + 1
              index[used++] = j + 1
              index[used++] = j + columns
              index[used++] = j + columns + 1
            }
          }
          for (const u of band) {
            const w = (center + width * (u - 0.43) * 2) * side
            const y =
              0.18 +
              Math.exp(-Math.abs(u - 0.43) * 12) * s * 0.78 +
              smooth(u, 0.44, 1) * height * (0.38 + 0.17 * Math.cos(a.z * 1.4 + a.x))
            pos.setXYZ(count, a.x + a.dx * w, a.z + a.dz * w, y)
            spray.setXY(count++, u, opacity)
          }
          prev = a
        }
      }
    }
    mist.flush()
    if (used) {
      geometry.setDrawRange(0, used)
      geometry.index.needsUpdate = pos.needsUpdate = spray.needsUpdate = true
      wake.visible = true
    }
  }
}
// One draw for the broken crest, spray and isolated droplets of all aircraft.
function sprayCloud(scene, uniforms) {
  const geometry = new T.InstancedBufferGeometry()
  geometry.copy(new T.PlaneGeometry(1, 1))
  const max = 4096
  const at = new T.InstancedBufferAttribute(new Float32Array(max * 4), 4)
  const style = new T.InstancedBufferAttribute(new Float32Array(max * 2), 2)
  geometry.setAttribute('at', at.setUsage(T.DynamicDrawUsage))
  geometry.setAttribute('style', style.setUsage(T.DynamicDrawUsage))
  const mesh = new T.Mesh(
    geometry,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms,
      vertexShader: `
      attribute vec4 at;
      attribute vec2 style;
      varying vec4 v;
      void main(){
        vec4 p=viewMatrix*vec4(at.xyz,1.);
        p.xy+=position.xy*at.w*vec2(1.4,1.);
        v=vec4(uv,style);
        gl_Position=projectionMatrix*p;
      }`,
      fragmentShader: `
      uniform sampler2D detail;
      varying vec4 v;
      void main(){
        vec2 p=v.xy-.5;
        float fade=1.-smoothstep(.015,.25,dot(p,p));
        float grain=texture2D(detail,v.xy*.36+v.w).b;
        float a=fade*v.z*mix(.16,1.,smoothstep(.19,.86,grain));
        gl_FragColor=vec4(.81,.94,1.,a);
        #include <colorspace_fragment>
      }`,
    }),
  )
  mesh.frustumCulled = false
  mesh.renderOrder = 1
  scene.add(mesh)
  let count = 0
  return {
    emit(x, y, z, r, alpha, seed) {
      if (count >= max || alpha < 0.012) return
      at.setXYZW(count, x, y, z, r)
      style.setXY(count++, alpha, seed)
    },
    flush() {
      mesh.visible = count > 0
      geometry.instanceCount = count
      if (count) at.needsUpdate = style.needsUpdate = true
      count = 0
    },
  }
}
