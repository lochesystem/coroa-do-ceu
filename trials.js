import { CatmullRomCurve3, Vector3 } from 'three'
import { ground, vec, spawn, step, dist } from './sim.js'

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
// Horizontal survey lines follow the ice channels and the gaps between cones.
// Elevations are resolved only when the pilot opens that arena.
const fjords = [
  ['Canal de gelo', 120, 1600, 310, 850, 60, 50, -300, -830, 0, -1720, 270, -2570],
  ['Porto branco', 150, 1610, 980, 1400, 1870, 920, 2240, 100, 1900, -820, 930, -1200, 0, -920],
  [
    'Baía polar',
    -170,
    1600,
    -920,
    1080,
    -1830,
    850,
    -2460,
    110,
    -2050,
    -780,
    -980,
    -920,
    0,
    -840,
    1250,
    -390,
  ],
  [
    'Luz do norte',
    90,
    1620,
    80,
    530,
    -340,
    -560,
    -1360,
    -970,
    -1640,
    -1810,
    -840,
    -2470,
    250,
    -2600,
    1270,
    -1950,
    1580,
    -880,
  ],
  [
    'Vale da névoa',
    180,
    1650,
    850,
    980,
    1130,
    -20,
    610,
    -760,
    -520,
    -810,
    -1630,
    -420,
    -1900,
    580,
    -990,
    1150,
    130,
    970,
    1140,
    1430,
  ],
  [
    'Mar de cristal',
    -120,
    1550,
    -480,
    620,
    -220,
    -580,
    660,
    -980,
    1680,
    -720,
    2350,
    60,
    2090,
    1120,
    1190,
    1990,
    0,
    2350,
    -1210,
    2150,
    -2090,
    1370,
  ],
  [
    'Três geleiras',
    170,
    1660,
    1150,
    1360,
    2220,
    730,
    2350,
    -440,
    1410,
    -940,
    300,
    -720,
    -830,
    -930,
    -1890,
    -1460,
    -1900,
    -2100,
    -860,
    -2560,
    260,
    -2190,
    370,
    -1060,
  ],
  [
    'Rota boreal',
    -110,
    1540,
    -810,
    830,
    -1840,
    810,
    -2410,
    -90,
    -1840,
    -930,
    -1460,
    -1940,
    -390,
    -2300,
    690,
    -2160,
    1700,
    -1600,
    2190,
    -610,
    1740,
    470,
    740,
    940,
    -210,
    560,
    -320,
    -490,
  ],
  [
    'Grande degelo',
    180,
    1570,
    860,
    1270,
    1770,
    1500,
    2450,
    620,
    1900,
    -320,
    1050,
    -1150,
    550,
    -2200,
    -640,
    -2560,
    -1750,
    -1880,
    -2310,
    -810,
    -2060,
    310,
    -1400,
    1350,
    -450,
    1740,
    170,
    760,
    -320,
    -530,
    130,
    -1610,
  ],
  [
    'Coroa polar',
    -150,
    1630,
    -980,
    1410,
    -1850,
    910,
    -2090,
    -170,
    -1290,
    -820,
    -320,
    -850,
    750,
    -570,
    1540,
    330,
    1590,
    1450,
    670,
    2100,
    -410,
    1960,
    -810,
    990,
    -90,
    -120,
    0,
    -1420,
    870,
    -2280,
    1970,
    -1730,
    2490,
    -550,
    2140,
    710,
    1260,
    1870,
    120,
    2350,
  ],
]
const caldera = [
  ['Rio de cinzas', 0, 1620, -160, 760, 130, -120, 40, -940, -240, -1910, 0, -2670],
  [
    'Língua de fogo',
    120,
    1670,
    940,
    1400,
    1880,
    1120,
    2390,
    250,
    1930,
    -680,
    930,
    -730,
    0,
    -1270,
    -280,
    -2380,
  ],
  [
    'Baía de enxofre',
    -120,
    1690,
    -370,
    670,
    -1240,
    190,
    -2220,
    240,
    -2570,
    -810,
    -1780,
    -1810,
    -650,
    -2200,
    420,
    -2370,
  ],
  [
    'Duas crateras',
    180,
    1600,
    440,
    470,
    1130,
    -340,
    2100,
    -790,
    2240,
    -1570,
    1300,
    -2260,
    130,
    -2400,
    -970,
    -2140,
    -2040,
    -1320,
  ],
  [
    'Fenda rubra',
    -200,
    1620,
    -1070,
    1160,
    -1990,
    570,
    -1970,
    -510,
    -1000,
    -1030,
    -30,
    -520,
    490,
    560,
    1370,
    1320,
    2160,
    810,
    2430,
    -320,
  ],
  [
    'Pedra negra',
    -380,
    1750,
    -1150,
    1540,
    -2040,
    1150,
    -2490,
    390,
    -2300,
    -810,
    -1560,
    -1790,
    -420,
    -2210,
    610,
    -1740,
    1130,
    -690,
    880,
    320,
    90,
    1330,
  ],
  [
    'Arco de magma',
    110,
    1520,
    820,
    970,
    1590,
    210,
    1690,
    -910,
    990,
    -1800,
    -30,
    -2090,
    -750,
    -1290,
    -1160,
    -190,
    -2050,
    580,
    -2020,
    1500,
    -910,
    2150,
    150,
    2290,
  ],
  [
    'Chuva de brasas',
    130,
    1570,
    1020,
    1420,
    1970,
    980,
    2440,
    -50,
    1830,
    -1130,
    730,
    -1070,
    -200,
    -420,
    -1340,
    190,
    -2140,
    -460,
    -1900,
    -1600,
    -870,
    -2380,
    310,
    -2620,
    1430,
    -2140,
    1990,
    -870,
  ],
  [
    'Olho do vulcão',
    -190,
    1610,
    -920,
    890,
    -1900,
    630,
    -2380,
    -320,
    -1650,
    -1100,
    -500,
    -930,
    570,
    -300,
    1590,
    170,
    2180,
    1090,
    1400,
    1940,
    240,
    1840,
    -310,
    750,
    30,
    -390,
    90,
    -1590,
    -920,
    -2390,
    -2110,
    -1730,
  ],
  [
    'Trono de fogo',
    130,
    1630,
    370,
    520,
    1150,
    -250,
    1920,
    -990,
    1690,
    -1910,
    760,
    -2450,
    -360,
    -2560,
    -1510,
    -1980,
    -2010,
    -870,
    -1270,
    -20,
    -170,
    80,
    790,
    820,
    1460,
    1640,
    950,
    2350,
    -80,
    2370,
    -1260,
    1760,
    -1500,
    650,
    -830,
    -480,
    190,
    -1180,
    1530,
    -650,
  ],
]
const circuits = []
export function circuit(arena = 0) {
  if (!circuits[arena])
    circuits[arena] = [paths, fjords, caldera][arena].map(([name, ...points], i) => {
      if (arena) {
        const flat = points
        points = []
        for (let k = 0; k < flat.length; k += 2)
          points.push([flat[k], 320 + 90 * Math.sin(k + i), flat[k + 1]])
      }

      const curve = new CatmullRomCurve3([
        vec(spawn(0)),
        new Vector3(0, 185, 2450),
        ...points.map((a) => new Vector3(...a)),
      ])
      let length = curve.getLength(),
        count = Math.round(length / (740 - i * 13))
      const gates = Array.from({ length: count }, (_, k) => {
        const t = (k + 1) / count
        return Object.assign(curve.getPointAt(t), { normal: curve.getTangentAt(t), radius: 104 - i * 4 })
      })
      if (arena) {
        // Raise each endpoint enough to clear the tallest feature along its approach.
        const nodes = [vec(spawn(0)), ...gates]
        for (let k = 1; k < nodes.length; k++) {
          const a = nodes[k - 1],
            b = nodes[k]
          for (let m = 0; m <= 40; m++) {
            const v = vec(a).lerp(b, m / 40)
            const h = ground(v.x, v.z, arena) + 185
            if (k > 1) a.y = Math.max(a.y, h)
            b.y = Math.max(b.y, h)
          }
        }
        for (let k = count - 1; k > 1; k--) nodes[k].y = Math.max(nodes[k].y, nodes[k + 1].y - 224)
        nodes[1].y = 225
        length = 0
        for (let k = 1; k <= count; k++) {
          const g = nodes[k]
          g.y = Math.max(g.y, nodes[k - 1].y - 224)
          g.normal.subVectors(nodes[Math.min(count, k + 1)], nodes[k - 1]).normalize()
          length += dist(g, nodes[k - 1])
        }
      }
      const targets = [
        Math.ceil(2.3 + length / (191 + 4 * i)),
        Math.ceil(3 + length / (151 + 3 * i)),
        Math.ceil(5 + length / (109 + 3 * i)),
      ]
      return { i, arena, key: arena * 10 + i, name, gates, length, targets }
    })
  return circuits[arena]
}
export const courses = circuit()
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
  s.trial = { course: circuit(s.arena)[i], index: 0, points: 0, stars: 0, bonus: 0, last: -10 }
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
  r.split = time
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
