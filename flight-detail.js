import * as T from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

// Build shared, single-material silhouettes before the first combat frame.
// Collapse sub-pixel details within a paint layer, keeping each layer's colour.
export function distantHull(model) {
  const positions = [],
    colors = [],
    indices = []
  const point = new T.Vector3()
  model.updateMatrixWorld(true)
  model.traverse((o) => {
    if (!o.isMesh) return
    const cells = new Map(),
      remap = []
    const {
      index,
      attributes: { position },
    } = o.geometry
    const tint = o.material.color.clone().add(o.material.emissive)
    for (let i = 0; i < position.count; i++) {
      point.fromBufferAttribute(position, i).applyMatrix4(o.matrixWorld)
      const key = Math.round(point.x * 6) + 256 * Math.round(point.y * 6) + 65536 * Math.round(point.z * 6)
      if (!cells.has(key)) {
        cells.set(key, positions.length / 3)
        positions.push(point.x, point.y, point.z)
        colors.push(tint.r, tint.g, tint.b)
      }
      remap.push(cells.get(key))
    }
    for (let i = 0; i < index.count; i += 3) {
      const a = remap[index.getX(i)],
        b = remap[index.getX(i + 1)],
        c = remap[index.getX(i + 2)]
      if (a !== b && b !== c && a !== c) indices.push(a, b, c)
    }
  })
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  geo.computeBoundingSphere()
  return new T.Mesh(geo, new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }))
}

// All eight bars and the halo have the same finish; keep their exact transforms.
export function supplyMarks() {
  const parts = [new T.TorusGeometry(27, 1.05, 5, 40).rotateX(1.57)]
  for (let k = 0; k < 4; k++)
    for (const [w, h] of [
      [12, 3],
      [3, 12],
    ])
      parts.push(new T.BoxGeometry(w, h, 1).translate(0, 0, 9.7).rotateY((k * Math.PI) / 2))
  return mergeGeometries(parts)
}
