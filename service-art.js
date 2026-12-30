import * as T from 'three'

// Eight padded tiles, shared by every instance. Vertex paint keeps the team
// colours on cloth and tools. The equipment labels use their own pigments.
let atlas
function sheet() {
  if (atlas) return atlas
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 512
  const c = canvas.getContext('2d')
  let seed = 414
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  const rect = (color, ...args) => {
    c.fillStyle = color
    c.fillRect(...args)
  }
  const text = (str, x, y, size, color = '#f6ebcc') => {
    c.font = '900 ' + size + 'px sans-serif'
    c.fillStyle = color
    c.fillText(str, x, y)
  }
  const ink = '#13202b',
    paper = '#f7eed8',
    yellow = '#ffb931'
  for (let tile = 0; tile < 8; tile++) {
    c.save()
    c.translate((tile % 4) * 256, tile >= 4 ? 256 : 0)
    c.beginPath()
    c.rect(0, 0, 256, 256)
    c.clip()
    rect(
      ['#eeeeee', '#ff6929', '#ffbf34', '#174969', '#e8e8e8', '#89332a', '#253f56', '#354e5c'][tile],
      0,
      0,
      256,
      256,
    )
    if (tile === 0 || tile === 1) {
      for (let i = 0; i < 256; i += 4) {
        rect('#0613281c', 0, i, 256, 2)
        rect('#fff6', i, 0, 1, 256)
      }
      for (let i = 0; i < 9; i++) {
        c.fillStyle = '#0a122526'
        c.beginPath()
        let y = random() * 256
        c.moveTo(0, y)
        c.lineTo(90 + random() * 160, y + 18)
        c.lineTo(0, y + 8)
        c.fill()
      }
      for (let x of tile ? [122, 134] : [38, 215]) {
        rect('#11233899', x - 2, 0, 5, 256)
        for (let i = 0; i < 256; i += 7) rect('#fff9', x + 3, i, 2, 4)
      }
      if (tile) {
        rect(ink, 125, 0, 7, 256)
        for (let i = 0; i < 256; i += 5) rect('#8e9da1', 126, i, 5, 2)
        rect('#651e16', 141, 77, 46, 24)
        text('OPS', 146, 94, 16)
        for (const x of [54, 145]) {
          rect('#781e12aa', x, 112, 56, 50)
          rect('#ef581d', x + 2, 114, 52, 44)
          rect('#ff9b49', x, 112, 56, 14)
          rect('#342926', x + 25, 118, 6, 6)
        }
      }
    } else if (tile === 2) {
      for (const x of [88, 151]) {
        rect(ink, x, 0, 17, 256)
        rect(paper, x + 4, 0, 7, 256)
      }
      rect(ink, 103, 110, 50, 43)
      text('07', 109, 143, 32)
    } else if (tile === 3) {
      for (let y = 0; y < 256; y++)
        rect(
          y < 138 ? 'hsl(198,62%,' + (73 - y * 0.4) + '%)' : 'hsl(210,65%,' + (10 + (y - 138) * 0.22) + '%)',
          0,
          y,
          256,
          1,
        )
      for (let x = 0; x < 256; x += 22) rect('#09152888', x, 137 - random() * 27, 20, 31)
      c.transform(1, 0, -0.32, 1, 0, 0)
      for (let x of [88, 112, 206]) rect('#e8fbff70', x, 26, 14, 99)
    } else if (tile >= 5) {
      rect('#0a1620', 6, 6, 244, 244)
      rect('#96a4a9', 11, 11, 234, 234)
      rect(['#a22d1e', '#293d4e', '#203444'][tile - 5], 13, 14, 230, 229)
      for (let x of [27, 211]) {
        rect(ink, x, 15, 20, 227)
        rect('#72808a', x + 2, 16, 15, 224)
        rect('#bfcccd', x + 3, 16, 3, 224)
        for (let y of [25, 222]) {
          rect('#152331', x + 4, y, 11, 10)
          rect('#ccd4cc', x + 6, y + 1, 6, 5)
        }
      }
      for (let y of [22, 209]) {
        rect(ink, 55, y, 146, 24)
        for (let x = 60; x < 194; x += 24) {
          c.save()
          c.translate(x, y + 3)
          c.transform(1, 0, 0.46, 1, 0, 0)
          rect(yellow, 0, 0, 11, 18)
          c.restore()
        }
      }
      if (tile !== 7) {
        for (let i = 0; i < 4; i++) {
          rect(ink, 63, 59 + i * 10, 70, 6)
          rect('#ffffff59', 63, 65 + i * 10, 70, 2)
        }
        rect(ink, 58, 108, 140, 44)
        text(tile === 5 ? 'TOOLS' : 'TT - 07', 67, 141, 32)
        rect(paper, 141, 161, 56, 36)
        for (let x = 145; x < 194; x += 4) rect(ink, x, 166, random() * 3 + 1, 21)
        text('TT / 04', 60, 182, 18)
      } else text('TT', 155, 195, 19)
    }
    if (tile >= 4 || tile === 2)
      for (let i = 0; i < 330; i++)
        rect(random() < 0.5 ? '#fff4' : '#1114', random() * 256, random() * 256, 1 + random() * 7, 1)
    c.restore()
  }
  atlas = new T.CanvasTexture(canvas)
  atlas.colorSpace = T.SRGBColorSpace
  atlas.anisotropy = 4
  return atlas
}
function uv(a, i, t, u, v) {
  const fit = (x) => 5 + 246 * T.MathUtils.clamp(x, 0, 1)
  a.setXY(i, (256 * (t % 4) + fit(u)) / 1024, (256 * (1 - (t >> 2)) + fit(v)) / 512)
}
export function cargo() {
  const geometry = new T.BoxGeometry(),
    a = geometry.attributes.uv
  for (let i = 0; i < a.count; i++) uv(a, i, 7, a.getX(i), a.getY(i))
  return {
    geometry,
    material: new T.MeshStandardMaterial({ map: sheet(), metalness: 0.34, roughness: 0.51 }),
  }
}

// Flat-shaded Blender faces share indices within each panel. Measure each
// connected island once so labels span both triangles, including side faces.
function panels(g) {
  const p = g.attributes.position,
    idx = g.index.array,
    links = Array.from({ length: p.count }, (_, i) => i)
  function root(i) {
    while (links[i] !== i) i = links[i]
    return i
  }
  for (let i = 0; i < idx.length; i += 3) {
    const r = root(idx[i])
    links[root(idx[i + 1])] = r
    links[root(idx[i + 2])] = r
  }
  const boxes = [],
    point = new T.Vector3()
  return links.map((_, i) => (boxes[root(i)] ??= new T.Box3()).expandByPoint(point.fromBufferAttribute(p, i)))
}
export function dress(obj) {
  const g = obj.geometry,
    name = obj.name
  const { position: p, normal: n, color: colors } = g.attributes
  const equipment = ['Cart', 'Gantry', 'Hangar'].includes(name)
  const boxes = equipment ? panels(g) : null
  const coords = new T.BufferAttribute(new Float32Array(p.count * 2), 2)
  const size = new T.Vector3()
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i),
      nz = n.getZ(i),
      nx = n.getX(i)
    const front = Math.abs(nz) >= Math.abs(nx)
    const h = front ? x * Math.sign(nz) : -z * Math.sign(nx)
    const red = colors.getX(i),
      blue = colors.getZ(i)
    let t = 0,
      u = 0.5 + h / 0.25,
      v = (y + 0.49) / 0.58
    if (equipment) {
      t = 4
      const b = boxes[i]
      b.getSize(size)
      const w = front ? size.x : size.z
      if (
        w > 0.58 &&
        w < 9 &&
        size.y > 0.36 &&
        w < 3.8 * size.y &&
        size.y < 6 &&
        Math.max(Math.abs(nx), Math.abs(nz)) > 0.99
      ) {
        t = name === 'Cart' || red > blue ? 5 : 6
        u = front ? (x - b.min.x) / w : (z - b.min.z) / w
        if (front ? nz < 0 : nx > 0) u = 1 - u
        v = (y - b.min.y) / size.y
      } else {
        u = (((front ? x : z) * 0.11) % 1) / 2 + 0.5
        v = (((Math.abs(n.getY(i)) > 0.8 ? (front ? z : x) : y) * 0.11) % 1) / 2 + 0.5
      }
    } else if (name === 'Vest') {
      u = 0.5 + h / 0.5
      v = (y - 0.08) / 0.45
      if (red > 0.95 && colors.getY(i) < 0.25) t = 1
      else if (red > 0.5 || blue < 0.04) t = 4
    } else if (name === 'Helmet') {
      u = 0.5 + x / 0.3
      v = (y - 0.185) / 0.111
      t = 4
      if (red > 0.95 && blue < 0.1) t = 2
      else if (blue > 0.23 && red < 0.04 && nz > 0.01) {
        t = 3
        v = (y - 0.088) / 0.107
      }
    }
    if (t !== 0 && t !== 4) colors.setXYZ(i, 1, 1, 1)
    uv(coords, i, t, u, v)
  }
  colors.needsUpdate = true
  g.setAttribute('uv', coords)
  obj.material = obj.material.clone()
  obj.material.map = sheet()
  obj.material.metalness = equipment ? 0.29 : name === 'Helmet' ? 0.2 : 0.04
  obj.material.roughness = equipment ? 0.54 : name === 'Helmet' ? 0.33 : 0.81
}
