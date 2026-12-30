import * as T from 'three'

// One repeating swatch per surface, shared across the fleet. Linear reflectance
// and normal maps are generated once, never during a flight.
const cache = new Map()
export function swatch(kind) {
  if (cache.has(kind)) return cache.get(kind)
  const N = 256,
    heights = new Float32Array(N * N),
    tint = new Uint8Array(N * N * 4),
    normals = new Uint8Array(tint.length)
  let seed = 37491
  const noise = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296 - 0.5
  const arc = (x) => Math.sin(Math.PI * x)
  for (let y = 0; y < N; y++) {
    const brush = noise()
    for (let x = 0; x < N; x++) {
      let i = y * N + x,
        n = noise(),
        h = 0,
        g = 0.83
      if (kind === 'weave') {
        const over = ((x >> 4) + (y >> 4)) % 4 < 2
        const a = over ? x : y,
          b = over ? y : x
        const strand = arc(((a % 16) + 0.5) / 16),
          thread = arc(a / 2)
        const glint = strand * arc(((b % 16) + 0.5) / 16)
        h = 0.85 * strand + 0.09 * thread
        g = 0.39 + 0.29 * strand + 0.19 * glint + 0.08 * thread + (over ? 0.14 : 0) + 0.06 * n
      } else if (kind === 'tread') {
        const u = ((x + y) % 64) - 32,
          v = ((x - y + 288) % 64) - 32
        h = Math.max(0, 1 - Math.hypot(u / 23, v / 7)) * 3 + 0.12 * n
        g = 0.54 + 0.13 * h + 0.24 * n
      } else if (kind === 'hide') {
        h = 0.21 * n + 0.12 * Math.sin(((x + 3 * arc(y / 8)) * Math.PI) / 4) * arc(y / 4)
        g = 0.75 + 0.35 * n + 0.3 * h
      } else if (kind === 'skin') {
        const seam = Math.min(x, y),
          rivet = (x === 6 && y % 32 === 6) || (y === 6 && x % 32 === 6)
        h = seam === 0 ? -1.15 : rivet ? -0.6 : 0.045 * n
        g = seam === 0 ? 0.51 : rivet ? 0.29 : 0.91 + 0.065 * n + 0.028 * brush
      } else {
        h = 0.13 * brush + 0.06 * n
        g = 0.81 + 0.23 * brush + 0.15 * n + 0.045 * arc(y / 32)
      }
      heights[i] = h
      tint.fill(Math.round(255 * T.MathUtils.clamp(g, 0, 1)), 4 * i, 4 * i + 3)
      tint[4 * i + 3] = 255
    }
  }
  const at = (x, y) => heights[(y & 255) * N + (x & 255)]
  const v = new T.Vector3()
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      v.set(at(x - 1, y) - at(x + 1, y), at(x, y - 1) - at(x, y + 1), 1).normalize()
      let i = (y * N + x) * 4
      normals.set([128 + 126 * v.x, 128 + 126 * v.y, 128 + 126 * v.z, 255], i)
    }
  function texture(bytes) {
    const t = new T.DataTexture(bytes, N, N)
    t.wrapS = t.wrapT = T.RepeatWrapping
    t.anisotropy = 4
    t.generateMipmaps = true
    t.minFilter = T.LinearMipmapLinearFilter
    t.magFilter = T.LinearFilter
    t.needsUpdate = true
    return t
  }
  const result = { map: texture(tint), normalMap: texture(normals) }
  cache.set(kind, result)
  return result
}
export function finishFleet(root, interior) {
  root.traverse((mesh) => {
    if (!mesh.isMesh) return
    const m = mesh.material
    const kind = interior
      ? {
          Carbon: 'weave',
          Leather: 'hide',
          Rubber: 'hide',
          Gunmetal: 'brushed',
          Nickel: 'brushed',
          Tread: 'tread',
        }[m.name]
      : { Enamel: 'skin', Ceramic: 'skin', Gunmetal: 'brushed', Nickel: 'brushed' }[m.name]
    if (!kind) return
    const geo = mesh.geometry
    if (!geo.attributes.uv) {
      const { position: p, normal: n } = geo.attributes
      const uv = new Float32Array(p.count * 2)
      for (let i = 0; i < p.count; i++) {
        const x = Math.abs(n.getX(i)),
          y = Math.abs(n.getY(i)),
          z = Math.abs(n.getZ(i))
        uv[2 * i] = (x > Math.max(y, z) ? p.getZ(i) : p.getX(i)) * 0.56
        uv[2 * i + 1] = (y >= Math.max(x, z) ? p.getZ(i) : p.getY(i)) * 0.56
      }
      geo.setAttribute('uv', new T.BufferAttribute(uv, 2))
    }
    const maps = swatch(kind)
    Object.assign(m, maps)
    m.roughnessMap = maps.map
    m.normalScale.setScalar({ weave: 0.52, brushed: 0.55, hide: 0.57, skin: 0.24, tread: 0.85 }[kind])
    m.roughness = { weave: 0.54, brushed: 0.44, hide: 0.83, skin: 0.37, tread: 0.64 }[kind]
    if (interior) {
      const color = { Carbon: 0x445568, Leather: 0x354453, Rubber: 0x192532, Gunmetal: 0x657482 }
      if (color[m.name]) m.color.setHex(color[m.name])
    }
  })
}
