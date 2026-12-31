import * as T from 'three'
import { jets, tailNumbers } from './sim.js'

export const liveries = [
  ['#176ee6', '#56dcff', 'VELOCIDADE', 'A-01'],
  ['#d32738', '#ff7342', 'INTERCEPTAÇÃO', 'F-02'],
  ['#e99512', '#ffcf4c', 'CARGA PESADA', 'C-03'],
  ['#00a599', '#98ffbf', 'ASA DELTA', 'AR-04'],
  ['#db8110', '#ffcc46', 'ASSALTO', 'M-07'],
]
// One reusable set of painted panels. All dimensions below are texture pixels.
export function paintBay(type) {
  const canvas = document.createElement('canvas')
  const floor = type === 'deck',
    gate = type === 'door'
  const w = (canvas.width = gate ? 2048 : 1024),
    h = (canvas.height = floor ? 1536 : gate ? 1024 : 512)
  const c = canvas.getContext('2d', { willReadFrequently: true })
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  const rect = (x, y, a, b, col) => {
    c.fillStyle = col
    c.fillRect(x, y, a, b)
  }
  function print(s, x, y, size, col, max = w) {
    c.fillStyle = col
    c.font = 'italic 1000 ' + size + 'px sans-serif'
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.fillText(s, x, y, max)
  }
  function polygon(col, ...p) {
    c.fillStyle = col
    c.beginPath()
    for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1])
    c.closePath()
    c.fill()
  }
  function pool(x, y, a, b, col) {
    c.save()
    c.translate(x, y)
    c.scale(a, b)
    const g = c.createRadialGradient(0, 0, 0, 0, 0, 1)
    g.addColorStop(0, col)
    g.addColorStop(1, 'transparent')
    rect(-1, -1, 2, 2, g)
    c.restore()
  }
  function stencil(x, y, n, size) {
    c.save()
    c.translate(x, y)
    c.scale(size, size)
    for (let k = 0; k < n; k++) polygon('#ffc045', k * 38, 0, k * 38 + 21, 0, k * 38 + 4, 28, k * 38 - 17, 28)
    c.restore()
  }
  function insignia(j, x, y, col) {
    c.save()
    c.translate(x, y)
    for (let s = 0; s < 2; s++) {
      c.scale(-1, 1)
      const profiles = [
        [0, -54, 32, -24, 184, -106, 86, 0, 31, 16, 55, 124, 0, 59],
        [0, -106, 36, -68, 116, -79, 187, -38, 90, -39, 53, 42, 0, 122],
        [0, -45, 52, -28, 80, -81, 193, -62, 159, 2, 80, 12, 54, 73, 0, 115],
        [0, -86, 190, 65, 58, 35, 18, 64, 0, 145],
        [0,-85,155,-85,173,-22,36,-22,29,100,0,130],
      ]
      polygon(col, ...profiles[j])
      if (j === 1) polygon('#0e1b31', 14, -39, 65, -25, 22, -16)
      if (j === 2)
        for (let k = 0; k < 3; k++)
          polygon('#0c2133', 93 + k * 23, -39, 105 + k * 23, -37, 89 + k * 23, 16, 81 + k * 23, 16)
      if (j === 3) polygon('#132634', 17, -14, 98, 29, 30, 10)
    }
    c.restore()
  }
  function repaint(j) {
    const [paint, light, role, id] = liveries[j]
    let seed = 492
    const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
    rect(0, 0, w, h, '#243449')
    const tile = gate ? 128 : floor ? 96 : 64
    for (let y = 0; y < h; y += tile)
      for (let x = 0; x < w; x += tile) rect(x, y, tile, tile, 'rgba(154,183,198,' + rand() * 0.17 + ')')
    if (gate) {
      for (let i = 0; i < 2; i++) {
        c.save()
        if (i) {
          c.translate(w, 0)
          c.scale(-1, 1)
        }
        polygon(paint, 0, 0, 446, 0, 202, h, 0, h)
        polygon(light, 459, 0, 482, 0, 238, h, 215, h)
        for (let k = 0; k < 6; k++) {
          const y = 235 + k * 89
          polygon('#051628ac', 0, y, 260 - k * 20, y - 110, 247 - k * 20, y - 52, 0, y + 55)
        }
        rect(45, 0, 40, h, '#172536')
        rect(55, 50, 13, h - 100, light)
        rect(102, 800, 760, 8, light)
        if (!i) stencil(320, 846, 14, 0.89)
        c.restore()
      }
      rect(440, 217, 1168, 23, '#09182a')
      print('T W I N    T A I L S     /     A V I A Ç Ã O', 1024, 286, 38, light)
      print(jets[j].toUpperCase(), 1024, 427, 176, '#f4f9fc', 1130)
      print(tailNumbers[j], 565, 655, 300, '#e5f1fa')
      insignia(j, 1482, 638, light)
      print(role, 1464, 858, 35, '#eafaff')
      rect(0, 938, w, 86, '#0b1c2a')
      for (let i = 0; i < 23; i++) rect(12 + 90 * i, 954, 68, 8, i % 4 ? paint : light)
      rect(1019, 0, 10, h, '#091824')
    } else if (floor) {
      rect(0, 0, w, h, '#101c2780')
      for (const s of [-1, 1]) {
        c.save()
        c.translate(w / 2, 0)
        c.scale(s, 1)
        rect(177, 0, 4, h, '#f7eab8')
        rect(186, 0, 10, h, paint)
        for (let k = 0; k < 15; k++) {
          rect(207, k * 105, 278, 3, '#8fa6ad')
          rect(202, k * 105 + 5, 5, 42, light)
          stencil(368, k * 105 + 32, 7, 0.42)
        }
        for (let k = 0; k < 8; k++) {
          rect(315 + k * 22, 0, 13, h, '#0d1726')
          for (let a = 0; a < h; a += 14) rect(315 + k * 22, a, 13, 3, '#627479')
        }
        c.restore()
      }
      for (let y = 30; y < h; y += 130) rect(503, y, 18, 69, '#d2decf')
      for (const x of [454, 570])
        for (let k = 0; k < 53; k++)
          rect(x + rand() * 27 - 14, rand() * h, 1 + rand() * 4, 80 + rand() * 325, '#050a101b')
      for (let y = 100; y < h; y += 216)
        for (const x of [168, 856]) {
          pool(x, y, 203, 150, paint + '90')
          pool(x, y, 130, 100, '#b0e4ff54')
        }
      for (let x of [292, 732]) print(id, x, 625, 54, '#d4dfdb', 145)
      for (let k = 0; k < 4; k++)
        polygon(
          light,
          465,
          248 + 37 * k,
          512,
          219 + 37 * k,
          559,
          248 + 37 * k,
          559,
          259 + 37 * k,
          512,
          230 + 37 * k,
          465,
          259 + 37 * k,
        )
      pool(512, 700, 215, 249, '#000711f2')
    } else {
      rect(0, 48, w, 194, paint)
      rect(0, 247, w, 8, light)
      print(jets[j].toUpperCase(), 513, 141, 111, '#edf5ff', 777)
      for (let a = 0; a < 12; a++) rect(50 + a * 81, 276, 54, 32, '#0b1827')
      for (let a = 0; a < 4; a++) {
        rect(a * 256 + 38, 344, 183, 148, '#121c2d')
        for (let k = 0; k < 12; k++) rect(a * 256 + 44, 350 + k * 11, 171, 4, '#425365')
        pool(130 + a * 256, 303, 122, 175, '#aadbff70')
      }
    }
    for (let y = 0; y < h; y += tile)
      for (let x = 0; x < w; x += tile) {
        rect(x, y, tile, 2, '#0007149a')
        rect(x, y + 2, tile, 1, '#e0fcff48')
        rect(x, y, 1, tile, '#040d1760')
        for (const a of [5, tile - 6])
          for (const b of [6, tile - 5]) {
            rect(x + a, y + b, 3, 4, '#bbdeed60')
            rect(x + a, y + b, 3, 3, '#000c1be0')
          }
        if (!floor) rect(x + rand() * tile, y + 3, 2 + rand() * 9, rand() * tile * 0.75, '#07132529')
      }
    if (gate) {
      for (const x of [372, 1024, 1676]) pool(x, 135, 397, 670, '#c1edff72')
      for (const x of [46, 2002]) pool(x, 528, 230, 613, light + '82')
    }
    const grain = c.createImageData(256, 256)
    for (let i = 0; i < grain.data.length; i += 4) {
      grain.data.fill(rand() < 0.46 ? 244 : 7, i, i + 3)
      grain.data[i + 3] = rand() * 22
    }
    const tileCanvas = document.createElement('canvas')
    tileCanvas.width = tileCanvas.height = 256
    tileCanvas.getContext('2d').putImageData(grain, 0, 0)
    rect(0, 0, w, h, c.createPattern(tileCanvas, 'repeat'))
    map.needsUpdate = true
  }
  return { map, repaint }
}
