import { CatmullRomCurve3, Vector3 } from 'three'
import { vec, spawn, step, dist } from './sim.js'

// Survey points in world metres. The first two gates leave room for takeoff.
const paths = [
  ['Voo inaugural', [0, 320, 1620], [0, 470, 600], [0, 540, -600], [0, 490, -1700], [0, 320, -2900]],
  [
    'Curva do farol',
    [200, 335, 1640],
    [650, 375, 720],
    [1480, 490, 50],
    [2300, 520, 230],
    [2750, 260, 1100],
    [2270, 330, 1950],
    [1400, 350, 2420],
  ],
  [
    'Além da ponte',
    [-170, 340, 1620],
    [-420, 490, 670],
    [0, 570, -230],
    [1250, 520, -680],
    [1930, 440, -1480],
    [1450, 510, -2240],
    [300, 590, -2680],
    [-1000, 490, -2650],
  ],
  [
    'Vento oeste',
    [0, 350, 1570],
    [-330, 675, 630],
    [-1160, 885, 0],
    [-2130, 915, -430],
    [-2700, 740, -1290],
    [-2100, 565, -2050],
    [-1200, 530, -2620],
    [0, 430, -2580],
  ],
  [
    'Volta da baía',
    [110, 370, 1600],
    [800, 665, 1070],
    [1750, 580, 840],
    [2390, 360, 230],
    [2580, 490, -860],
    [1880, 585, -1900],
    [730, 685, -2200],
    [-150, 565, -1590],
    [0, 520, -300],
    [0, 340, 1250],
  ],
  [
    'Rota das ilhas',
    [-130, 355, 1610],
    [-510, 570, 760],
    [-1040, 840, -20],
    [-2010, 875, -850],
    [-1840, 650, -1830],
    [-1050, 540, -2600],
    [220, 470, -2730],
    [1230, 635, -2070],
    [1740, 440, -970],
    [2240, 280, 150],
    [2220, 360, 1320],
  ],
  [
    'Serra azul',
    [75, 320, 1640],
    [610, 380, 590],
    [1540, 420, -100],
    [2120, 525, -1230],
    [1440, 645, -2140],
    [30, 840, -1970],
    [-1170, 890, -1650],
    [-2200, 700, -1210],
    [-2770, 800, -90],
    [-2200, 855, 1150],
    [-1030, 590, 2020],
    [200, 335, 2450],
  ],
  [
    'Maré alta',
    [0, 300, 1610],
    [0, 505, 360],
    [-570, 670, -660],
    [-1550, 745, -1180],
    [-1850, 530, -2130],
    [-820, 410, -2670],
    [410, 490, -2530],
    [1550, 645, -1640],
    [1630, 480, -420],
    [970, 410, 470],
    [430, 630, 1530],
    [1030, 575, 2350],
    [2110, 380, 1880],
    [2590, 300, 820],
  ],
  [
    'Duplo horizonte',
    [-120, 350, 1640],
    [-560, 600, 750],
    [-1590, 900, 330],
    [-2400, 825, -600],
    [-2150, 535, -1730],
    [-940, 820, -1730],
    [260, 750, -820],
    [1350, 520, 80],
    [2280, 365, -150],
    [2440, 550, -1320],
    [1430, 570, -2300],
    [230, 430, -2620],
    [-450, 840, -1750],
    [-150, 610, -400],
    [0, 330, 1620],
  ],
  [
    'Coroa dos céus',
    [0, 305, 1610],
    [360, 485, 420],
    [1420, 350, -270],
    [2180, 450, -1050],
    [1830, 520, -2090],
    [520, 635, -2430],
    [-660, 880, -1780],
    [-1700, 850, -410],
    [-2450, 850, 360],
    [-2220, 600, 1410],
    [-1150, 540, 2130],
    [0, 650, 1860],
    [1110, 705, 1170],
    [1770, 540, 140],
    [1230, 430, -810],
    [110, 585, -690],
    [-500, 540, 300],
    [-120, 350, 1630],
    [550, 300, 2640],
  ],
]
export const courses = paths.map(([name, ...points], i) => {
  const curve = new CatmullRomCurve3([
    vec(spawn(0)),
    new Vector3(0, 185, 2450),
    ...points.map((a) => new Vector3(...a)),
  ])
  const length = curve.getLength(),
    count = Math.round(length / (740 - i * 13))
  const gates = Array.from({ length: count }, (_, k) => {
    const t = (k + 1) / count
    return Object.assign(curve.getPointAt(t), { normal: curve.getTangentAt(t), radius: 104 - i * 4 })
  })
  const targets = [
    Math.ceil(2.3 + length / (191 + 4 * i)),
    Math.ceil(3 + length / (151 + 3 * i)),
    Math.ceil(5 + length / (109 + 3 * i)),
  ]
  return { i, name, gates, length, targets }
})
export function grade(course, time) {
  const i = course.targets.findIndex((t) => time <= t + 1e-7)
  return i < 0 ? 0 : 3 - i
}
export function clockText(time) {
  const cs = Math.max(0, Math.round(time * 100))
  return (
    Math.floor(cs / 6000) +
    ':' +
    String(Math.floor(cs / 100) % 60).padStart(2, '0') +
    '.' +
    String(cs % 100).padStart(2, '0')
  )
}
export function beginTrial(s, i) {
  s.boxes = []
  s.crown = { x: 0, y: 8000, z: 0 }
  s.drop = Infinity
  s.trial = { course: courses[i], index: 0, points: 0, stars: 0, bonus: 0, last: -10 }
}
export function crossing(gate, from, to) {
  const a = vec(from).sub(gate).dot(gate.normal),
    b = vec(to).sub(gate).dot(gate.normal)
  if (a === b || a * b > 0) return null
  const t = a / (a - b)
  const distance = dist(vec(from).lerp(to, t), gate)
  return distance <= gate.radius ? { t, distance } : null
}
export function raceStep(s, c) {
  const r = s.trial,
    p = s.planes[0],
    from = vec(p),
    dt = 1 / 60
  if (r.done) return
  step(s, [c], dt)
  if (s.time < 0) return
  if (p.dead) {
    r.crash ??= s.time
    return
  }
  if (r.crash != null) {
    r.done = 'Impacto'
    r.time = r.crash
    return
  }
  const gate = r.course.gates[r.index],
    hit = crossing(gate, from, p)
  const time = hit ? s.time - dt * (1 - hit.t) : s.time
  const limit = r.course.targets[2]
  if (time > limit + 1e-7) {
    r.time = limit
    r.done = 'Tempo esgotado'
    return
  }
  if (!hit) return
  r.index++
  r.last = s.time
  r.bonus = hit.distance <= gate.radius * 0.35 ? 150 : 100
  r.points += r.bonus
  if (r.index === r.course.gates.length) {
    r.time = time
    r.stars = grade(r.course, time)
    r.points += Math.round((limit - time) * 10)
    r.done = 'Percurso concluído'
  }
}
