import { CatmullRomCurve3, Vector3 } from 'three'

// Closed, disjoint shipping lanes. The two launches in each lane travel
// at equal speed so that even an unlimited training session is safe.
function lane(speed, points) {
  const line = new CatmullRomCurve3(
    points.map(([x, z]) => new Vector3(x, 0, z)),
    true,
  )
  line.arcLengthDivisions = points.length * 384
  return { line, speed, period: line.getLength() / speed }
}
const lanes = [
  lane(15, [
    [185, 2100],
    [205, 1630],
    [185, 1100],
    [-35, 781],
    [-270, 1050],
    [-192, 1610],
    [-174, 2040],
    [-82, 2340],
    [128, 2350],
  ]),
  lane(11, [
    [534, 2170],
    [814, 2035],
    [1205, 2170],
    [1440, 2350],
    [1250, 2540],
    [740, 2510],
    [465, 2400],
  ]),
  lane(13, [
    [-425, 2580],
    [-989, 2650],
    [-1520, 2490],
    [-1750, 2230],
    [-1890, 2400],
    [-1540, 2770],
    [-848, 2900],
    [-278, 2820],
    [-139, 2640],
  ]),
]
const phases = [0.02, 0.44, 0.18, 0.67, 0.06, 0.58]
export const periods = phases.map((_, i) => lanes[i >> 1].period)
const point = new Vector3(),
  tangent = new Vector3()
export function shipAt(i, time) {
  const { line, speed, period } = lanes[i >> 1]
  const u = phases[i] + time / period
  const progress = u - Math.floor(u)
  line.getPointAt(progress, point)
  line.getTangentAt(progress, tangent)
  // The bow of the Blender mesh points along local -Z.
  return [point.x, point.z, Math.atan2(-tangent.x, -tangent.z), speed]
}
export const fleetAt = (time) => phases.map((_, i) => shipAt(i, time))
