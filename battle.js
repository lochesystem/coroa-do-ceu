export const teamNames = ['Azul', 'Laranja']
export const teamInk = ['#55dfff', '#ff924b']
export const ruleName = (r) =>
  r.mode === 'squad'
    ? 'Esquadrão'
    : r.mode === 'last'
      ? 'Último Sobrevivente'
      : r.shared
        ? 'Tempo herdado'
        : '5 min seguidos'
export const allied = (s, a, b) => s.mode === 'squad' && s.teams[a.i] === s.teams[b.i]
export const alive = (p) => !p.out && !p.dead
export const watching = (s, id) =>
  s.planes.filter((p) => alive(p) && (s.mode === 'last' || allied(s, s.planes[id], p)) && p.i !== id)
export function prepare(s, mode) {
  if (mode !== 'squad' && mode !== 'last') return
  s.mode = mode
  s.teams = []
  const roster = s.planes.filter((p) => !p.out).sort((a, b) => Number(a.bot) - Number(b.bot))
  roster.forEach((p, i) => (s.teams[p.i] = i % 2))
  s.points = [0, 0]
  s.radius = 4000
}
export function radius(left) {
  return left > 60
    ? 2200 + 1800 * Math.min(1, Math.max(0, (left - 150) / 30))
    : 450 + (1750 * Math.max(0, left)) / 60
}
export const range = (p) => Math.hypot(p.x, p.y, p.z)
export function rank(a, b) {
  return (
    (a.dead ? 1 : 0) - (b.dead ? 1 : 0) ||
    (b.fell || 0) - (a.fell || 0) ||
    b.kills - a.kills ||
    b.integrity - a.integrity ||
    range(a) - range(b) ||
    a.i - b.i
  )
}
export function resolve(s, hp) {
  const live = s.planes.filter(alive)
  if (s.mode === 'last') {
    if (live.length > 1 && s.left > 0) return
    const list = s.planes.filter((p) => !p.out)
    for (const p of list) p.integrity = Math.max(0, p.hp) / hp[p.j]
    s.win = list.sort(rank)[0]?.i ?? 0
    s.result = live.length === 1 ? 'Sobrevivência' : live.length ? 'Tempo esgotado' : 'Queda simultânea'
  } else {
    const teams = new Set(live.map((p) => s.teams[p.i]))
    if (teams.size === 2 && s.left > 0) return
    const diff = s.points[0] - s.points[1]
    s.winner = teams.size === 1 ? [...teams][0] : diff === 0 ? -1 : diff > 0 ? 0 : 1
    s.result = teams.size === 1 ? 'Eliminação total' : teams.size ? 'Tempo esgotado' : 'Queda simultânea'
    // win is the legacy end-of-round signal. Team outcomes always use winner.
    s.win = s.planes.find((p) => !p.out && s.teams[p.i] === s.winner)?.i ?? 0
  }
}
