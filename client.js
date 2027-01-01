import { drawQuest } from './quest-guide.js'
import { distantHull, supplyMarks } from './flight-detail.js'
import { teamInk, teamNames, rank, range, ruleName, allied, alive, watching, prepare } from './battle.js'
import { squadShells } from './shells.js'
import { freePalm, flightGlove, leverShade, cabinShadows } from './pilot.js'
import { tour, center as liftCenter } from './inspection.js'
import { obscured } from './weather.js'
import { actuators, pose, checkSurfaces } from './controls-airframe.js'
import { cargo } from './service-art.js'
import { workshop, shutterOpening } from './workshop.js'
import { studio } from './clip.js'
import { flightTape } from './flight-tape.js'
import { finishFleet } from './finishes.js'
import { arenaNames, arenaId } from './arenas.js'
import { ringCourse } from './rings.js'
import { recorder, readGhost, saveGhost, ghostView } from './ghost.js'
import { circuit, clockText, beginTrial, raceStep } from './trials.js'
import { flightLink } from './network.js'
import { pursuit } from './pursuit.js'
import { fleetAt } from './patrol.js'
import { ordnance } from './ordnance.js'
import { cinema } from './cinema.js'
import { nozzle, boostBlur } from './propulsion.js'
import * as T from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { V, box, sphere, lit, mesh, loadBay, world, crown, group } from './world.js'
import {
  ships,
  jets,
  tailNumbers,
  airframes,
  hp,
  max,
  roll,
  items,
  colors,
  names,
  vec,
  rot,
  orient,
  solid,
  clear,
  dir,
  track,
  groundVelocity,
  dist,
  create,
  pilot,
  step,
  clamp,
  tau,
  ground,
  spawn,
  shotSpeed,
} from './sim.js'
import { init, audio, fx } from './audio.js'
const pilotAssist = pursuit()
let useUntil = 0,
  followTap = false,
  prevAim = false,
  prevUse = false,
  readyTone = false,
  cancelAim = false
const $ = (v) => document.getElementById(v),
  canvas = $('hud'),
  ctx = canvas.getContext('2d'),
  R = new T.WebGLRenderer({ canvas: $('view'), antialias: true, alpha: false }),
  scene = new T.Scene(),
  cam = new T.PerspectiveCamera(72, 1, 0.046, 15500),
  rig = group(scene),
  origin = group(rig),
  camRig = group(origin),
  clock = new T.Clock()
camRig.add(cam)
R.xr.enabled = true
R.xr.setReferenceSpaceType('local')
const params = new URLSearchParams(location.search),
  mobile = matchMedia('(pointer:coarse)').matches,
  storage = 'coroa-1'
let pref = {
  j: 0,
  volume: 0.6,
  engines: 0.3,
  ghost: true,
  ultra: false,
  cinema: !mobile && !/OculusBrowser|Quest|Android/i.test(navigator.userAgent),
  effects: 0.8,
  soft: true,
  free: true,
  motion: true,
  left: false,
  sens: 1,
  inv: false,
  third: false,
  tap: false,
  gasAuto: true,
  veteran: false,
  scale: 1,
  seat: [],
  ...JSON.parse(localStorage.getItem(storage) || '{}'),
}
// Migrate the old assisted default once, keeping seats and all other preferences.
if (!pref.directFlight) {
  pref.directFlight = true
  pref.free = true
  save()
}
pref.seat = jets.map((_, i) => pref.seat?.[i] || {})
pref.arena = arenaId(pref.arena)
let arenaBack = 'home',
  previewArena = 0
function arenas() {
  arenaBack = page
  previewArena = pref.arena
  nav('arenas')
}
function arenaMenu(l, r) {
  txt('COROA DO CÉU    /    SELEÇÃO DE ARENA', l, 55, 17, cyan)
  txt('Arenas', l, 122, 62, white, 'left', 'italic 900')
  const descriptions = [
    ['Ponte, cidade e ilhas tropicais', 'Passe sob a ponte e siga a frota.'],
    ['Montanhas de gelo e canais estreitos', 'Use os vales para despistar rivais.'],
    ['Ilhas vulcânicas ao pôr do sol', 'Contorne as crateras e corte pela costa.'],
  ]
  arenaNames.forEach((name, i) =>
    btn(
      '0' + (i + 1) + '    ' + name,
      l,
      204 + i * 78,
      385,
      65,
      () => {
        previewArena = i
        focus = 3
      },
      i === previewArena,
    ),
  )
  btn(
    arenaBack === 'training' ? 'Decolar' : 'Confirmar arena',
    l,
    480,
    385,
    60,
    () => {
      pref.arena = previewArena
      save()
      if (arenaBack === 'training') launch(false, true)
      else nav(arenaBack)
    },
    true,
  )
  btn('Voltar', l, 610, 240, 57, pause)
  rect(r - 530, 516, 530, 151, '#061a2bee')
  rect(r - 530, 516, 5, 151, gold)
  txt(arenaNames[previewArena].toUpperCase(), r - 506, 551, 26, gold, 'left', 'italic 900')
  txt(descriptions[previewArena][0], r - 506, 597, 22, white)
  txt(descriptions[previewArena][1], r - 506, 632, 20, cyan)
}
const speedBlur = boostBlur(R)
let surge = 0
function save() {
  localStorage.setItem(storage, JSON.stringify(pref))
}
let screening = null,
  tape,
  returnToResult
const saveSize = () => {
  if (R.xr.isPresenting || screening) return
  cam.aspect = innerWidth / innerHeight
  cam.updateProjectionMatrix()
  R.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.28 : 1.65) * pref.scale)
  R.setSize(innerWidth, innerHeight, false)
  canvas.width = Math.round(720 * cam.aspect)
  canvas.height = 720
}
saveSize()
addEventListener('resize', saveSize)
let sky, service
const base = group(scene),
  showcase = group(scene),
  cabin = group(rig),
  control = group(cabin),
  stick = group(control),
  throttle = group(control)
let drawView
let s,
  me = 0,
  page = 'home',
  focus = -1,
  buttons = [],
  note = '',
  until = 0,
  tm = 0,
  ready = false,
  vr = false,
  immersive = false,
  pad,
  room,
  ws,
  code = params.get('sala') || '',
  pilotName = localStorage.piloto || '',
  mode = 'crown',
  shared = false,
  bots = true,
  back = 'home',
  preview = 0,
  hot = false,
  previous = 0,
  trail = [],
  replay,
  command = {},
  gas = 0.85,
  keys = {},
  touch = {},
  mouse = { x: 0, y: 0 },
  pointer = false,
  lastSeq = 0,
  lastSample = -1,
  acc = 0,
  nextSend = 0,
  lock = false,
  viewYaw = 0,
  viewPitch = 0,
  look = false
let model = [],
  cab = [],
  wing = [],
  actors = [],
  supply = [],
  drawShots,
  flashes = [],
  ribbons = [],
  link = flightLink(),
  offset = 0
const on = (p) => p === page,
  player = () => s?.planes[me],
  fly = () => on('fly') && !!s,
  show = (v) => {
    note = v
    until = tm + 3.2
  }
function panel(w, h, width, parent, z, y) {
  let c = document.createElement('canvas')
  c.width = w
  c.height = h
  let tex = new T.CanvasTexture(c)
  tex.colorSpace = T.SRGBColorSpace
  tex.minFilter = T.LinearFilter
  tex.generateMipmaps = false
  let m = mesh(
    parent,
    new T.PlaneGeometry(width, (width * h) / w),
    new T.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }),
    0,
    y,
    z,
  )
  return { m, c, x: c.getContext('2d'), tex }
}
const dash = panel(960, 248, 0.866, cabin, -0.635, -0.36),
  glass = panel(960, 600, 1.12, cabin, -1.16, 0),
  ui = panel(1280, 720, 2.34, rig, -1.64, 0)
ui.m.visible = false
ui.m.material.depthTest = false
ui.m.renderOrder = 50
const walk = tour(),
  shades = []
let exploring = false
const rim = mesh(scene, new T.TorusGeometry(5.42, 0.043, 6, 96), lit(0x32ffff))
rim.rotation.x = Math.PI / 2
rim.position.copy(liftCenter)
rim.visible = false
const grips = [],
  powers = []
const studioLight = new T.PointLight(0xfff5ec, 440, 32)
studioLight.position.set(1.2, 6, -4)
rig.add(studioLight)
const emblem = crown(scene),
  beam = mesh(
    scene,
    new T.CylinderGeometry(2, 12, 650, 10),
    new T.MeshBasicMaterial({ color: 0xffd039, transparent: true, opacity: 0.32, depthWrite: false }),
  )
const supplyKit = cargo(),
  marks = supplyMarks(),
  distant = [],
  plumes = [],
  hues = [0xff7143, 0x4bedff, 0xffde47, 0x7aff92, 0xbb85ff]
for (let i = 0; i < 16; i++) {
  let a = group(scene),
    c = hues[i % 5]
  mesh(a, supplyKit.geometry, supplyKit.material, 0, 0, 0, 19, 19, 19)
  a.add(
    new T.LineSegments(
      new T.EdgesGeometry(new T.BoxGeometry(21, 21, 21)),
      new T.LineBasicMaterial({ color: c }),
    ),
  )
  mesh(a, marks, lit(c))
  supply.push(a)
}
for (let i = 0; i < 8; i++) {
  let root = group(scene),
    hull = group(root),
    shield = mesh(
      root,
      sphere,
      new T.MeshBasicMaterial({ color: 0x49dfff, transparent: true, opacity: 0.23, depthWrite: false }),
      0,
      0,
      0,
      9,
    ),
    fire = group(root)
  actors.push({ root, hull, shield, fire, j: -1 })
  for (let k = 0; k < 2; k++) {
    let geom = new T.BufferGeometry(),
      arr = new Float32Array(3 * 30)
    geom.setAttribute('position', new T.BufferAttribute(arr, 3))
    let line = new T.Line(
      geom,
      new T.LineBasicMaterial({ color: 0xffffff, opacity: 0.66, transparent: true }),
    )
    line.frustumCulled = false
    scene.add(line)
    ribbons.push({ arr, line })
  }
}
function equip(i, j) {
  let a = actors[i]
  if (j === a.j) return
  a.j = j
  if (a.far) a.far.removeFromParent()
  a.far = distant[j].clone()
  a.root.add(a.far)
  a.hull.clear()
  a.fire.clear()
  a.controls = actuators(j)
  a.hull.add(model[j].clone())
  a.mist = mesh(
    a.hull,
    new T.ConeGeometry(6, 5, 32, 1, true),
    new T.MeshBasicMaterial({
      map: bloom,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
      side: T.DoubleSide,
    }),
    0,
    0,
    1,
  )
  a.mist.rotation.x = -Math.PI / 2
  for (let x of j ? [1, -1] : [1]) {
    let [u, v, w] = airframes[j].engine
    nozzle(group(a.fire, u * x, v, w + 0.05), bloom, j)
  }
}
const burstMesh = new T.InstancedMesh(new T.IcosahedronGeometry(1), lit(0xffffff), 400),
  dummy = new T.Object3D()
burstMesh.frustumCulled = false
scene.add(burstMesh)
const flare = document.createElement('canvas')
flare.width = flare.height = 128
const paint = flare.getContext('2d'),
  grad = paint.createRadialGradient(64, 64, 0, 64, 64, 64)
;['#ffffffff', '#ffffffe0', '#ffffff72', '#ffffff20', '#ffffff00'].forEach((v, i) =>
  grad.addColorStop(i / 4, v),
)
paint.fillStyle = grad
paint.fillRect(0, 0, 128, 128)
const bloom = new T.CanvasTexture(flare)
const blast = Array.from({ length: 7 }, () => {
  const sprite = new T.Sprite(
    new T.SpriteMaterial({ map: bloom, transparent: true, depthWrite: false, blending: T.AdditiveBlending }),
  )
  scene.add(sprite)
  sprite.visible = false
  return sprite
})
const smokeGeo = new T.PlaneGeometry(1, 1)
const smoke = new T.InstancedMesh(
  smokeGeo,
  new T.MeshBasicMaterial({
    map: bloom,
    transparent: true,
    depthWrite: false,
    opacity: 0.8,
    side: T.DoubleSide,
  }),
  400,
)
smoke.frustumCulled = false
scene.add(smoke)
const ringFX = mesh(
  scene,
  new T.RingGeometry(0.93, 1, 64),
  new T.MeshBasicMaterial({
    color: 0xffcc66,
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    blending: T.AdditiveBlending,
  }),
)
ringFX.visible = false
let blastT = 9
function explode(p, size = 1) {
  if (size === 1) {
    blastT = 0
    ringFX.position.copy(p)
    blast.forEach((sprite, i) => {
      sprite.position.copy(p).addScaledVector(new V().randomDirection(), i * 1.7)
      sprite.material.color.set(i === 0 ? 0xff7920 : i % 2 ? 0xffb42d : 0xff5010)
    })
  }

  for (let i = 0; i < (size === 1 ? 92 : 10); i++)
    flashes.push({
      v: new V().randomDirection().multiplyScalar(Math.random() * 74 * size),
      p: vec(p),
      size,
      t: 0,
      life: (0.32 + Math.random() * 1.56) * size,
      ash: i % 4 === 0,
    })
}
function effects(dt, eye) {
  let count = 0
  ringFX.visible = blastT < 0.75
  if (ringFX.visible) {
    ringFX.lookAt(eye)
    ringFX.scale.setScalar(5 + blastT * 55)
    ringFX.material.opacity = 0.52 * Math.max(0, 1 - blastT / 0.75) ** 2
  }
  blastT += dt
  blast.forEach((sprite, i) => {
    sprite.visible = blastT < 1.85
    if (!sprite.visible) return
    sprite.position.y += dt * i * 1.9
    sprite.scale.setScalar((i ? 27 : 85) * (1 + blastT * 0.62))
    sprite.material.opacity = Math.max(0, 1 - blastT / 1.85) ** 1.45 * (i ? 1.6 : 0.9)
  })

  let n = 0
  flashes = flashes.filter((f) => {
    f.t += dt
    if (f.t > f.life || n >= 400) return false
    let k = f.t / f.life
    dummy.position.copy(f.p).addScaledVector(f.v, f.t * (1 - k * 0.52))
    dummy.position.y += f.ash ? -16 * f.t * f.t : f.t * 8
    if (f.ash) {
      dummy.scale.set(0.74, 0.27, 2.56).multiplyScalar(f.size * (1 - k))
      dummy.rotation.set(k * 8, k * 11, k * 6)
      dummy.updateMatrix()
      burstMesh.setMatrixAt(n, dummy.matrix)
      burstMesh.setColorAt(n++, new T.Color(k < 0.32 ? 0xffb42e : 0x223044))
    } else if (count < 400) {
      dummy.scale.setScalar(f.size * (4 + 19 * Math.sin(k * 2.9)) * (1 - k ** 3))
      dummy.lookAt(eye)
      dummy.updateMatrix()
      smoke.setMatrixAt(count, dummy.matrix)
      smoke.setColorAt(
        count++,
        new T.Color(
          k < 0.15 ? 0xfff7ab : k < 0.36 ? 0xff8d11 : k < 0.55 ? 0xff3911 : k < 0.78 ? 0x633b36 : 0x343843,
        ),
      )
    }
    return true
  })
  smoke.count = count
  smoke.instanceMatrix.needsUpdate = true
  if (count) smoke.instanceColor.needsUpdate = true
  burstMesh.count = n
  burstMesh.instanceMatrix.needsUpdate = true
  if (n) burstMesh.instanceColor.needsUpdate = true
}
const loader = new GLTFLoader()
async function boot() {
  const [assets, all, missile, pilotModel] = await Promise.all([
    loadBay(loader),
    Promise.all(
      ['Jet', 'Cabin'].flatMap((n) =>
        jets.map(async (_, j) => {
          const version = j === 4 ? '0210' : n === 'Cabin' && j !== 1 ? '0111' : n === 'Jet' ? '0160' : '0110'
          return (await loader.loadAsync('assets/' + n + j + '.glb?v=' + version)).scene
        }),
      ),
    ),
    loader.loadAsync('assets/Lanca.glb?v=071'),
    loader.loadAsync('assets/Pilot.glb?v=grip2'),
  ])
  for (const h of hands) h.animate = flightGlove(pilotModel.scene, h.glove, h.arm)
  drawShots = ordnance(scene, missile.scene, bloom)
  sky = world(scene, assets, mobile || /OculusBrowser|Quest|Android/i.test(navigator.userAgent))
  drawView = cinema(R, scene, cam)
  service = workshop(scene, assets)
  model = all.slice(0, jets.length)
  distant.push(...model.map(distantHull))
  cab = all.slice(jets.length)
  all.forEach((root, i) => finishFleet(root, i >= jets.length))
  for (let i = 0; i < jets.length; i++) {
    for (let [name, list] of [
      ['Grip', grips],
      ['Power', powers],
    ]) {
      let part = cab[i].getObjectByName(name)
      part.userData.mount = part.position.clone()
      part.removeFromParent()
      part.position.set(0, 0, 0)
      part.userData.shadow = leverShade(part, name === 'Power')
      list.push(part)
    }
    shades[i] = cabinShadows(cab[i])
    model[i].traverse((m) => {
      if (m.material?.name === 'Visor') {
        m.material.envMapIntensity = 1.65
        m.material.roughness = 0.115
      }
    })
  }
  // Exterior visto pelo assento. Remove o canopy fechado e mantém as superfícies laterais.
  for (let j = 0; j < jets.length; j++) {
    let visual = model[j].clone()
    visual.position.set(0, -1.23, [1.52, 2.21, 1.9, 1.62, 3.1][j])
    visual.traverse((m) => {
      if (!m.isMesh || m.userData.hinge || m.userData.fan) return
      let geo = m.geometry.clone(),
        v = geo.attributes.position,
        index = []
      for (let k = 0; k < geo.index.count; k += 3) {
        let ids = [0, 1, 2].map((n) => geo.index.getX(k + n))
        if (ids.some((n) => Math.abs(v.getX(n)) > 1.35) || ids.every((n) => v.getZ(n) > 1.6))
          index.push(...ids)
      }
      geo.setIndex(index)
      m.geometry = geo
    })
    wing.push(visual)
    cabin.add(visual)
  }
  ready = true
  select(pref.j)
  $('boot').remove()
  if (code) page = 'online'
  R.setAnimationLoop(frame)
  navigator.xr
    ?.isSessionSupported('immersive-vr')
    .then((v) => (immersive = v))
    .catch(() => {})
}
function select(j) {
  pref.j = (j + jets.length) % jets.length
  save()
  showcase.clear()
  showcase.add(model[pref.j].clone())
  wing.forEach((w, k) => (w.visible = k === pref.j))
  for (let a of cab) cabin.remove(a)
  cabin.add(cab[pref.j])
  stick.clear()
  throttle.clear()
  stick.add(grips[pref.j])
  throttle.add(powers[pref.j])
  preview = 0
  seat()
}
function seat() {
  let a = pref.seat[pref.j],
    sign = pref.left ? -1 : 1,
    mount = grips[pref.j].userData.mount,
    power = powers[pref.j].userData.mount
  cabin.position.set(-(a.x || 0), -(a.y || 0), -(a.z || 0))
  stick.position.set(sign * mount.x, mount.y + (a.h || 0), mount.z + (a.d || 0))
  throttle.position.set(sign * power.x, power.y + (a.h || 0), power.z + (a.d || 0))
}
function inspect(enable) {
  exploring = enable
  walk.reset()
  buttons = []
  focus = -1
  release()
}
function nav(p) {
  if (exploring) inspect(false)
  rim.visible = false
  viewYaw = viewPitch = 0
  page = p
  focus = -1
  buttons = []
  keys = {}
  mouse = { x: 0, y: 0 }
  touch = {}
  release()
  if (p !== 'fly') document.exitPointerLock?.()
}
function leave() {
  link.reset()
  if (ws) {
    ws.onclose = null
    ws.close()
    ws = null
  }
  room = null
  s = null
  me = 0
  replay = null
  trail = []
  flashes = []
  nav('home')
}
function launch(online = false, training = false, course = null) {
  if (!online) {
    s = create(shared, training || course != null, course == null, course == null ? pref.arena : raceArena)
    me = 0
    s.veteran = !!pref.veteran
    s.planes[0] = pilot(0, pref.j, pilotName || 'Você')
    if (!training && course == null) prepare(s, mode)
    if (course != null) {
      beginTrial(s, course)
      recording = recorder(s.trial.course, pref.j)
      tape = flightTape(s.trial.course)
      opponent = pref.ghost ? readGhost(s.trial.course) : null
    }
    if (training) {
      s.planes[0].miss = 1
      s.planes[0].item = 1
    }
  }
  if (fly() && online) return
  lastScore = ''
  nav('fly')
  gas = pref.gasAuto ? 0.84 : 0
  acc = lastSeq = 0
  trail = []
  replay = null
  lastSample = -1
  viewYaw = viewPitch = 0
  previous = 0
  offset = 0
  flashes = []
  blastT = 9
  fx()
  if (!mobile && !vr && !pad && navigator.userActivation.isActive)
    $('hud')
      .requestPointerLock?.()
      ?.catch(() => {})
}
let retryUntil = 0
function join(id, session) {
  if (!session) {
    nav('wait')
    retryUntil = 0
  }
  let sock = (ws = new WebSocket(
    location.hostname === 'localhost' || location.hostname === '127.0.0.1'
      ? 'ws://' + location.hostname + ':8080'
      : 'wss://coroa-do-ceu.onrender.com',
  ))
  sock.onopen = () =>
    sock.send(
      JSON.stringify({
        code: id,
        session,
        j: pref.j,
        bots,
        shared,
        mode,
        battle: 1,
        fleet: jets.length,
        veteran: !!pref.veteran,
        arena: pref.arena,
        name: pilotName,
      }),
    )
  sock.onclose = () => {
    if (sock !== ws) return
    if (room?.live && s && s.win < 0) {
      if (!retryUntil) retryUntil = Date.now() + 4800
      if (Date.now() < retryUntil) {
        show('Reconectando à sala…')
        setTimeout(() => {
          if (sock === ws) join(room.code, room.session)
        }, 400)
        return
      }
    }
    leave()
    show('Conexão encerrada. Tente novamente.')
  }
  sock.onerror = () => show('Servidor indisponível')
  sock.onmessage = (e) => {
    if (sock !== ws) return
    let m = JSON.parse(e.data)
    if (m.notice) return show(m.notice)
    if (m.error) {
      leave()
      show(m.error)
      return
    }
    if (m.code) {
      if (retryUntil) {
        retryUntil = 0
        show('Conexão recuperada')
      }
      room = m
      me = m.i
      if (!room.live) nav('room')
      else if (on('score')) nav('room')
    }
    if (m.s) {
      let old = s
      s = m.s
      if (!fly() && s.mode && s.win >= 0 && old?.win < 0 && !on('room')) {
        replay = null
        nav('score')
      }
      if (!fly()) link.reset()
      link.receive(s, old, me, performance.now() / 1000)
      if (!old || on('room')) launch(true)
    }
  }
}
function send(o) {
  if (ws?.readyState === 1) ws.send(JSON.stringify(o))
}
function release() {
  walk.release()
  pilotAssist.reset()
  followTap = prevAim = prevUse = readyTone = false
  useUntil = 0
  cancelAim = !!player()?.lock
  if (player()) {
    player().lock = 0
    player().target = -1
  }
  for (let h of hands) {
    h.hold = false
    h.trackStart = null
    h.armed = false
  }
  pointer = false
  lock = false
  look = false
  command = { cancel: true }
  send({ c: command })
}
function resume() {
  nav('fly')
  if (!mobile && !vr && !pad && !replay?.watch)
    $('hud')
      .requestPointerLock?.()
      ?.catch(() => {})
}
function pause() {
  if (exploring) return inspect(false)
  if (fly()) {
    nav('pause')
    back = 'pause'
  } else if (on('pause')) resume()
  else if (on('arenas')) nav(arenaBack === 'training' ? 'home' : arenaBack)
  else if (on('finish')) races(chosen)
  else if (!on('home')) {
    if (['options', 'calibrate', 'controls'].includes(page)) nav(back)
    else leave()
  }
}
const white = '#f5f6ed',
  gold = '#ffcc48',
  cyan = '#68efff',
  ink = '#071a2a',
  muted = '#a4c2d2',
  red = '#ff7454'
let g = ctx,
  W = 1280,
  H = 720,
  X = 640,
  Y = 360
function rect(x, y, w, h, c) {
  g.fillStyle = c
  g.fillRect(x, y, w, h)
}
function txt(v, x, y, size = 24, c = white, align = 'left', weight = 750, font = 'Arial') {
  g.fillStyle = c
  g.textAlign = align
  g.textBaseline = 'middle'
  g.font = weight + ' ' + size + 'px ' + font
  g.fillText(String(v), x, y)
}
function line(x, y, u, v, c, w = 2) {
  g.strokeStyle = c
  g.lineWidth = w
  g.beginPath()
  g.moveTo(x, y)
  g.lineTo(u, v)
  g.stroke()
}
function ring(x, y, r, c, w = 2, start = 0, end = tau) {
  g.beginPath()
  g.arc(x, y, r, start, end)
  g.lineWidth = w
  g.strokeStyle = c
  g.stroke()
}
function btn(label, x, y, w, h, fn, primary = false, small = false) {
  let i = buttons.length,
    sel = focus === i
  buttons.push({ x, y, w, h, fn, label })
  rect(x, y, w, h, sel ? cyan : primary ? gold : '#102d41ef')
  rect(x, y, 4, h, sel ? white : primary ? '#fff2a4' : '#36728b')
  txt(
    label,
    small ? x + w / 2 : x + 21,
    y + h / 2 + 1,
    small ? 19 : 24,
    sel || primary ? ink : white,
    small ? 'center' : 'left',
    800,
  )
  if (!small) txt('›', x + w - 24, y + h / 2 - 1, 29, sel || primary ? ink : cyan, 'center')
}
function activate(i) {
  let b = buttons[i]
  if (b) {
    init()
    fx(470, 810, 0.095, 0.11)
    b.fn()
  }
}
const drawShells = squadShells(scene)
const drawRings = ringCourse(scene)
const drawGhost = ghostView(scene)
let recording,
  opponent,
  previewGhost,
  previewKey = -1
let raceArena = 0,
  courses = circuit(0)
function raceRecords() {
  if (!raceArena) return (pref.runs ??= {})
  return ((pref.extraRuns ??= {})[raceArena] ??= {})
}
let records = raceRecords()
function chooseCircuit(id) {
  raceArena = id
  courses = circuit(id)
  records = raceRecords()
  chosen = Math.min(9, courses.filter((c) => records[c.i]?.stars).length)
  focus = -1
}
const levelNo = (i) => String(i + 1).padStart(2, '0')
const totalStars = () => courses.reduce((n, c) => n + (records[c.i]?.stars || 0), 0)
let chosen = 0
function startRace(i) {
  if (i > 0 && !records[i - 1]?.stars) return
  chosen = i
  launch(false, false, i)
}
function races(i) {
  leave()
  if (i == null) chooseCircuit(pref.arena)
  else chosen = i
  nav('trials')
}
const clips = studio(
  (third) => {
    returnToResult = { s, gas }
    screening = tape.player(s, tape.splits, opponent)
    screening.third = third
    s = screening.state
    nav('clip')
    R.setPixelRatio(1)
    R.setSize(1280, 720, false)
    canvas.width = 1280
    canvas.height = 720
    cam.aspect = 16 / 9
    cam.fov = third ? 72 : 84
    cam.updateProjectionMatrix()
    flashes = []
    blastT = 9
    for (const h of hands) h.glove.visible = h.arm.visible = h.laser.visible = false
    return screening
  },
  () => {
    s = returnToResult.s
    gas = returnToResult.gas
    returnToResult = screening = null
    cam.fov = 72
    flashes = []
    blastT = 9
    saveSize()
    nav('finish')
  },
  pref,
)
async function openStudio() {
  const r = s.trial
  if (vr) {
    try {
      await R.xr.getSession().end()
    } catch {
      show('Saia do VR para abrir o replay')
      return
    }
  }
  clips.show(
    tape,
    r.course.name + '  /  ' + clockText(r.time),
    'Coroa-do-Ceu-' + (raceArena + 1) + '-' + levelNo(chosen),
  )
}
function finishRace(r) {
  const i = r.course.i,
    best = records[i]
  if (r.stars) {
    r.fast = !best || r.time < best.time
    records[i] = {
      time: Math.min(best?.time ?? Infinity, r.time),
      stars: Math.max(best?.stars || 0, r.stars),
      points: Math.max(best?.points || 0, r.points),
    }
    save()
    if (r.time < (readGhost(r.course)?.time ?? Infinity)) {
      r.saved = saveGhost(r.course, recording.finish(r.time))
      previewKey = -1
    }
  }
  fx(r.stars ? 650 : 380, r.stars ? 1400 : 115, 0.5, 0.26)
  nav('finish')
}
function rating(x, y, n, size) {
  for (let j = 0; j < 3; j++) {
    g.beginPath()
    for (let a = 0; a < 10; a++) {
      const angle = (a * Math.PI) / 5 - Math.PI / 2,
        d = size * (a % 2 ? 0.48 : 1)
      g.lineTo(x + j * size * 2.45 + d * Math.cos(angle), y + d * Math.sin(angle))
    }
    g.closePath()
    g.fillStyle = j < n ? gold : '#416077'
    g.fill()
  }
}
function courseMenu() {
  const r = s?.trial,
    result = on('finish')
  const c = courses[chosen],
    best = records[chosen]
  const left = 56,
    side = W - 480
  if (previewKey !== c.key) {
    previewKey = c.key
    previewGhost = readGhost(c)
  }
  txt('CONTRARRELÓGIO     /     ' + arenaNames[raceArena].toUpperCase(), left, 51, 17, cyan)
  if (!result)
    btn(
      'Trocar arena   •   ' + arenaNames[raceArena],
      side - 39,
      85,
      463,
      56,
      () => {
        chooseCircuit((raceArena + 1) % 3)
        pref.arena = raceArena
        save()
      },
      false,
      true,
    )
  txt(result ? r.done : 'Circuito de aros', left, 110, 49, white, 'left', 'italic 900')
  txt(totalStars() + ' / 30', W - 96, 65, 28, gold, 'right')
  txt('★', W - 69, 65, 31, gold, 'center')
  if (!result) {
    const w = (side - left - 44) / 2
    courses.forEach((track, i) => {
      const x = left + (i % 2) * (w + 12),
        y = 173 + Math.floor(i / 2) * 83,
        selected = i === chosen,
        rec = records[i],
        ok = !i || records[i - 1]?.stars
      const active = ok && focus === buttons.length
      if (ok)
        buttons.push({
          x,
          y,
          w,
          h: 73,
          label: track.name,
          fn: () => {
            chosen = i
            focus = launchIndex
          },
        })
      rect(x, y, w, 73, active ? '#225770' : selected ? '#20435b' : '#0c283bd9')
      rect(x, y, 4, 73, active ? white : selected ? gold : ok ? cyan : '#315068')
      txt(levelNo(i), x + 16, y + 25, 21, ok ? gold : muted)
      txt(track.name, x + 59, y + 25, 21, ok ? white : muted)
      if (ok) {
        rating(x + 68, y + 51, rec?.stars || 0, 10)
        txt(rec ? clockText(rec.time) : 'Sem tempo', x + w - 16, y + 51, 16, cyan, 'right')
      } else txt('Conclua a fase ' + levelNo(i - 1), x + 59, y + 51, 16, '#83a1b1')
    })
    const launchIndex = buttons.length
    btn('Decolar   /   ' + levelNo(chosen), side, 610, 424, 63, () => startRace(chosen), true)
    btn('Voltar', left, 610, 194, 63, leave)
    btn(jets[pref.j] + '   •   Trocar avião', left + 208, 610, 322, 63, () => select(pref.j + 1), false, true)
  } else {
    if (tape?.available)
      btn(vr ? 'Sair do VR e gravar replay' : 'Gravar replay', side, 86, 424, 55, openStudio, false, true)
    txt(levelNo(chosen) + '    /    ' + c.name.toUpperCase(), left, 199, 23, cyan)
    rating(left + 42, 296, r.stars, 43)
    txt(clockText(r.time), left, 407, 70, white, 'left', 'italic 900')
    txt(r.points + ' pts    /    ' + r.index + ' de ' + c.gates.length + ' aros', left, 482, 28, gold)
    txt(
      !r.stars
        ? 'Recomece no hangar para tentar novamente.'
        : r.fast
          ? 'Novo recorde de tempo!'
          : 'Percurso completo!',
      left,
      544,
      23,
      cyan,
    )
    if (r.stars && chosen < 9) btn('Próxima fase', left, 610, 313, 63, () => startRace(chosen + 1), true)
    btn(
      'Tentar de novo',
      left + (r.stars && chosen < 9 ? 326 : 0),
      610,
      311,
      63,
      () => startRace(chosen),
      !r.stars || chosen === 9,
    )
    btn('Percursos', side, 610, 424, 63, () => races(chosen))
    if (chosen === 9 && r.stars) txt('10 / 10   •   Circuito completo', left + 335, 296, 24, gold)
  }
  rect(side, 173, 424, 405, '#0b2c43f5')
  txt(levelNo(chosen) + '   /   ' + c.name, side + 22, 205, 24, white)
  txt(
    c.gates.length + ' AROS    •    ' + (c.length / 1000).toFixed(1).replace('.', ',') + ' KM',
    side + 22,
    238,
    16,
    cyan,
  )
  const x = side + 302,
    y = 332
  ring(x, y, 83, '#29526a', 2)
  line(x - 83, y, x + 83, y, '#1a415a')
  line(x, y - 83, x, y + 83, '#1a415a')
  let a = x,
    b = y + 74
  for (const gate of c.gates) {
    const u = x + gate.x * 0.023,
      v = y + gate.z * 0.023
    line(a, b, u, v, cyan, 2.5)
    a = u
    b = v
  }
  ring(x, y + 74, 4, gold, 4)
  ring(a, b, 4, '#63ffc8', 4)
  c.targets.forEach((t, k) => {
    rating(side + 31, 286 + k * 44, 3 - k, 10)
    txt(clockText(t), side + 108, 286 + k * 44, 20, white)
  })
  txt(
    'Recorde   ' + (best ? clockText(best.time) + '   /   ' + best.points + ' pts' : '—'),
    side + 22,
    445,
    20,
    gold,
  )
  line(side + 22, 469, side + 400, 469, '#28536a')
  const description =
    r?.saved === 'session'
      ? 'Salvo só nesta sessão'
      : previewGhost
        ? jets[previewGhost.j] + '   /   ' + clockText(previewGhost.time)
        : 'Conclua para gravar seu primeiro voo'
  btn(
    'Fantasma   •   ' + (pref.ghost ? 'Ligado' : 'Desligado'),
    side + 20,
    480,
    384,
    50,
    () => {
      pref.ghost = !pref.ghost
      save()
    },
    pref.ghost,
    true,
  )
  txt(description, side + 212, 554, 18, cyan, 'center')
  if (!result)
    txt('100 pts por aro   •   150 pelo centro   •   +10 por segundo restante', left, 145, 16, muted)
}
function raceHUD(p, inside) {
  const r = s.trial,
    gate = r.course.gates[r.index]
  if (!gate) return
  const left = r.course.targets[2] - s.time
  const target = r.course.targets.findIndex((t) => t >= s.time - 1e-7)
  const v = vec(gate).sub(p).applyQuaternion(rot(p).invert())
  if (!inside)
    v.applyQuaternion(camRig.quaternion.clone().invert())
      .sub(cam.position)
      .applyQuaternion(cam.quaternion.clone().invert())
  const scale = inside ? (960 * 1.16) / 1.12 : H / (2 * Math.tan((cam.fov * Math.PI) / 360))
  let dx = (v.x * scale) / Math.max(1, -v.z),
    dy = (-v.y * scale) / Math.max(1, -v.z)
  if (v.z >= 0) {
    dx = v.x < 0 ? -W : W
    dy = 0
  }
  const m = Math.max(Math.abs(dx) / (X - 80), Math.abs(dy) / (Y - 135), 1)
  const finish = r.index === r.course.gates.length - 1
  const color = finish ? '#67ffc3' : gold
  if (m > 1) {
    g.save()
    g.translate(X + dx / m, Y + dy / m)
    g.rotate(Math.atan2(dy, dx))
    g.beginPath()
    g.moveTo(19, 0)
    g.lineTo(-12, -14)
    g.lineTo(-5, 0)
    g.lineTo(-12, 14)
    g.closePath()
    g.fillStyle = color
    g.fill()
    g.restore()
  }
  rect(X - 290, 20, 580, 62, '#041928e8')
  txt('ARO  ' + (r.index + 1) + ' / ' + r.course.gates.length, X - 270, 40, 19, color)
  txt(Math.round(dist(gate, p)) + ' m', X - 270, 64, 19, white)
  txt(clockText(s.time), X, 50, 33, left < 10 ? red : white, 'center')
  txt(r.points + ' PTS', X + 267, 40, 19, gold, 'right')
  rating(X + 135, 63, 3 - target, 9)
  txt(fmt(r.course.targets[target] ?? 0), X + 267, 64, 19, cyan, 'right')
  rect(X - 290, 82, 580, 4, '#316079')
  rect(X - 290, 82, (580 * r.index) / r.course.gates.length, 4, color)
  if (s.time < 1) {
    txt(s.time < 0 ? Math.ceil(-s.time) : 'VÁ', X, Y - 85, 57, gold, 'center')
    txt(
      r.course.name.toUpperCase() + '   /   ' + fmt(r.course.targets[2]) + ' PARA CONCLUIR',
      X,
      119,
      20,
      white,
      'center',
    )
  }
  if (s.time - r.last < 0.85) txt(r.bonus === 150 ? 'CENTRO   +150' : '+100', X, 133, 23, cyan, 'center')
  if (opponent && s.time >= 1) {
    const d = r.delta
    const label =
      d == null
        ? 'FANTASMA   ' + clockText(opponent.time)
        : 'FANTASMA   ' + (d > 0 ? '+' : '−') + Math.abs(d).toFixed(2).replace('.', ',') + ' s'
    rect(X - 132, 88, 264, 28, '#021523cc')
    txt(label, X, 102, 17, d > 0 ? gold : cyan, 'center')
  }
  const y = inside ? 478 : (screening?.third ?? pref.third) ? H - 52 : 165
  rect(X - 147, y - 17, 294, 34, '#031727df')
  txt(Math.round(p.speed * 3.6) + ' km/h', X - 133, y, 17, white)
  txt('NITRO', X - 25, y, 15, cyan)
  rect(X + 38, y - 3, 95, 6, '#476375')
  rect(X + 38, y - 3, p.nitro * 95, 6, p.turbo ? gold : cyan)
  ring(X, Y, 4, white, 2)
}

function hangarPanel() {
  if (exploring) return
  const l = 21,
    j = pref.j
  rect(0, 0, 448, 720, '#071927f8')
  rect(0, 0, 6, 720, gold)
  txt('T W I N   T A I L S    /    ' + tailNumbers[j], l, 31, 16, cyan)
  txt('HANGAR', l, 82, 55, white, 'left', 'italic 900')
  jets.forEach((name, i) =>
    btn(tailNumbers[i] + '     ' + name, l, 117 + i * 47, 406, 42, () => select(i), i === j),
  )
  for (const [i, n] of ['KM/H', 'CASCO', 'ROLAGEM'].entries()) {
    txt(n, l + i * 138, 370, 15, muted)
    txt([Math.round(max[j] * 3.6), hp[j], roll[j] + '°/s'][i], l + i * 138, 399, 24)
  }
  btn('Explorar hangar', l, 433, 406, 56, () => inspect(true), true)
  btn('Experimentar cabine', l, 498, 406, 47, () => {
    back = 'jets'
    nav('calibrate')
  })
  btn('Confirmar', l, 554, 197, 46, () => nav('home'), false, true)
  btn('Voltar', l + 207, 554, 199, 46, () => nav('home'), false, true)
  txt('Gatilho na base • segure e arraste para girar', l, 627, 17, cyan)
  txt('Esq. move    /    Dir. gira e muda a altura', l, 657, 17, white)
  txt('X recentra    /    B ou Y volta ao painel', l, 686, 17, white)
}
function menu() {
  buttons = []
  if (vr && on('controls')) {
    rect(0,0,W,H,'#061828fa')
    txt('COMO PILOTAR',56,53,38,white,'left','italic 900')
    txt(ws ? 'ONLINE   /   VOO EM ANDAMENTO' : s ? 'QUEST 3   /   PAUSA' : 'QUEST 3   /   HANGAR',1222,53,23,gold,'right')
    line(56,91,1224,91,'#385267')
    drawQuest(g,hands,pref)
    line(56,557,1224,557,'#385267')
    txt(s?.trial?'Percurso de aros   /   Armas e perseguição desativadas':'Míssil   /   A menos de 850 m, segure até TRAVADO e solte.',56,597,23,white)
    txt(pref.tap?'Aproxime a mão e aperte a lateral para pegar ou soltar.':'Segure a lateral perto do manche ou da manete.',56,654,22,cyan)
    rect(934,595,288,66,gold)
    txt(back==='fly'?'Y    Retomar voo':'Y    Voltar',1078,628,25,ink,'center')
    return
  }
  if (vr && on('jets')) return hangarPanel()
  let grad = g.createLinearGradient(0, 0, W, 0)
  grad.addColorStop(0, '#041425fc')
  grad.addColorStop(0.33, '#062239e6')
  grad.addColorStop(0.74, '#0d2d4612')
  grad.addColorStop(1, '#0d2d4600')
  rect(
    0,
    0,
    vr && on('home') ? 458 : W,
    H,
    on('home') || on('jets') || on('arenas') ? grad : vr ? '#061828f5' : '#061828ef',
  )
  let l = 56,
    r = W - 56
  if (on('arenas')) return arenaMenu(l, r)
  if (on('trials') || on('finish')) return courseMenu()
  if (on('home') || on('jets')) {
    for (let i = 0; i < 3; i++) line(l + 9 + i * 11, 48, l + i * 11, 63, gold, 6)
    txt('T W I N   T A I L S', l + 48, 57, 16, white)
    if (on('home')) {
      txt('COROA', l - 4, 132, 87, white, 'left', 'italic 1000')
      txt('DO CÉU', l - 4, 209, 83, gold, 'left', 'italic 1000')
      if (vr) btn('Arenas  /  ' + arenaNames[pref.arena], l, 245, 332, 46, arenas, false, true)
      else txt(arenaNames[pref.arena].toUpperCase() + '    /    COMBATE AÉREO', l, 276, 16, cyan)
      ;[
        ['Jogar', () => nav('play')],
        ['Multiplayer', () => nav('online')],
        ['Circuito de aros', () => races()],
        ['Aeronaves', () => nav('jets')],
        [
          'Treino livre',
          () => {
            arenas()
            arenaBack = 'training'
          },
        ],
        [
          'Opções',
          () => {
            back = 'home'
            nav('options')
          },
        ],
      ].forEach(([a, f], i) => btn(a, l, 302 + i * 55, 332, 48, f, i === 0))
      if (!vr) btn('Arenas   /   ' + arenaNames[pref.arena], r - 485, 482, 485, 54, arenas, false, true)
      if (immersive || vr) btn(vr ? 'Sair do VR' : 'Entrar em VR', l, 639, 332, 47, enterVR, true, true)
      else txt(mobile ? 'TOQUE    /    GAMEPAD' : 'MOUSE + TECLADO    /    GAMEPAD', l, 662, 16, muted)
    } else {
      txt('HANGAR', l, 122, 60, white, 'left', 'italic 900')
      jets.forEach((n, j) =>
        btn(tailNumbers[j] + '    ' + n, l, 174 + j * 65, 339, 56, () => select(j), j === pref.j),
      )
      btn('Experimentar cabine', l, 510, 339, 56, () => {
        back = 'jets'
        nav('calibrate')
      })
      btn('Confirmar', l, 579, 339, 56, () => nav('home'), true)
      btn('‹  Girar', r - 283, 88, 130, 46, () => (preview -= 0.55), false, true)
      btn('Girar  ›', r - 140, 88, 140, 46, () => (preview += 0.55), false, true)
    }

    if (vr) return
    rect(r - 485, 549, 485, 132, '#061a2bee')
    rect(r - 485, 549, 5, 132, gold)
    let j = pref.j
    txt(tailNumbers[j] + '   /   ' + jets[j].toUpperCase(), r - 459, 582, 28, white, 'left', 'italic 900')
    txt(['AGILIDADE', 'INTERCEPTAÇÃO', 'RESISTÊNCIA', 'EQUILÍBRIO', 'ASSALTO'][j], r - 20, 582, 15, cyan, 'right')
    ;['KM/H', 'CASCO', 'ROLAGEM'].forEach((v, i) => {
      let x = r - 458 + i * 150
      txt(v, x, 620, 14, muted)
      txt([max[j] * 3.6, hp[j], roll[j] + '°/s'][i], x, 652, 25)
    })
    if (!vr) {
      rect(r - 177, 35, 177, 35, '#071c2ddd')
      txt('ALFA     /     0.21.0', r - 88, 53, 16, white, 'center')
    }
    return
  }
  let title = {
    play: 'Escolha o combate',
    wait: 'Conectando…',
    pause: 'Menu de voo',
    options: 'Opções',
    online: 'Multiplayer',
    room: 'Sala  /  ' + room?.code,
    score: 'Resultado',
    controls: 'Como pilotar',
  }[page]
  txt('TWIN TAILS     /     COROA DO CÉU', l, 54, 17, cyan)
  txt(title, l, 116, 52, white, 'left', 'italic 900')
  let action = (t, i, f, a = false) => btn(t, l, 189 + i * 76, 421, 62, f, a)
  let info = (v, i, c = muted) => txt(v, 530, 216 + i * 42, 22, c)
  const rule = () => ruleName({ mode, shared })
  const selectMode = (n) => {
    shared = n === 1
    mode = ['crown', 'crown', 'last', 'squad'][n]
  }
  const current = mode === 'last' ? 2 : mode === 'squad' ? 3 : shared ? 1 : 0
  if (on('play')) {
    action('Decolar', 0, () => launch(), true)
    btn(
      'Bots    /    ' + (pref.veteran ? 'Veterano' : 'Casual'),
      530,
      586,
      345,
      52,
      () => {
        pref.veteran = !pref.veteran
        save()
      },
      false,
      true,
    )
    for (const [i, name] of [
      'Coroa • 5 min seguidos',
      'Coroa • Tempo herdado',
      'Último Sobrevivente',
      'Esquadrão',
    ].entries())
      btn(name, l, 261 + i * 54, 421, 47, () => selectMode(i), current === i, true)
    action('Controles', 3.9, () => {
      back = 'play'
      nav('controls')
    })
    action('Arena   /   ' + arenaNames[pref.arena], 4.8, arenas)
    if (mode === 'squad') {
      info('ESQUADRÃO    /    4 × 4', 0, gold)
      info('Derrube todo o time rival antes que alguém volte.', 1)
      info('Em 5 min, vence o time com mais abates.', 2)
      info('＋  Aliado     •     ◇  Rival     •     Sem fogo amigo', 3, cyan)
      info('Retorno em 5 s, depois +3 s por queda até 20 s.', 5)
      info('Enquanto espera, acompanhe seus aliados.', 6)
      info('Você voa pelo time Azul no modo solo.', 8, teamInk[0])
    } else if (mode === 'last') {
      info('ÚLTIMO SOBREVIVENTE    /    1 VIDA', 0, gold)
      info('Elimine os rivais e seja o último no ar.', 1)
      info('O domo fecha com 3 min e 1 min restantes.', 3, cyan)
      info('Fora dele, o casco perde resistência.', 4)
      info('Aos 5 min, vence quem estiver vivo com mais', 6)
      info('abates. Desempate por casco e distância ao centro.', 7)
    } else {
      info('01    Atravesse a coroa dourada.', 0, gold)
      info('02    Sobreviva até o fim da contagem.', 1, white)
      info('03    O tiro fatal transfere a coroa.', 2, white)
      info(shared ? 'O próximo piloto herda o tempo restante.' : 'Cada roubo reinicia os cinco minutos.', 4)
      info('Você e 7 rivais • ' + jets[pref.j], 6, cyan)
      info('Pegue caixas para obter armas e defesa.', 7)
    }
  }
  if (on('online')) {
    action('Criar sala', 0, () => join(''), true)
    action('Entrar  /  ' + code.padEnd(4, '_'), 1, () =>
      code.length === 4 ? join(code) : show('Digite os quatro caracteres'),
    )
    action('Modo  /  ' + rule(), 2, () => selectMode((current + 1) % 4))
    action('Bots    /    ' + (bots ? (pref.veteran ? 'Veterano' : 'Casual') : 'Não'), 3, () => {
      if (!bots) {
        bots = true
        pref.veteran = false
      } else if (!pref.veteran) pref.veteran = true
      else bots = false
      save()
    })
    action('Piloto    ' + (pilotName || 'Automático'), 4, () => {
      if (!vr) {
        pilotName = (prompt('Nome do piloto', pilotName) ?? pilotName).slice(0, 14)
        localStorage.piloto = pilotName
      } else {
        pilotName = names[(names.indexOf(pilotName) + 1) % 8]
      }
    })
    btn('Arena   /   ' + arenaNames[pref.arena], 530, 553, 484, 58, arenas)
    info('Código da sala', 0, cyan)
    ;[...'0123456789ABCDEF', '⌫'].forEach((v, i) =>
      btn(
        v,
        530 + (i % 6) * 82,
        255 + Math.floor(i / 6) * 66,
        74,
        57,
        () => (code = v === '⌫' ? code.slice(0, -1) : (code + v).slice(-4)),
        false,
        true,
      ),
    )
    info('A primeira conexão pode demorar.', 7)
  }
  if (on('wait')) info('Aguardando o servidor no Render…', 0)
  if (on('room')) {
    action(
      room.host ? 'Iniciar partida' : 'Aguardando anfitrião',
      0,
      () => room.host && send({ start: true }),
      room.host,
    )
    action('Copiar convite', 1, () =>
      navigator.clipboard
        .writeText(location.href.split('?')[0] + '?sala=' + room.code)
        .then(() => show('Convite copiado'))
        .catch(() => show(room.code)),
    )
    info(
      ruleName(room) +
        (room.bots ? '  •  Bots ' + (room.veteran ? 'Veterano' : 'Casual') : '  •  Só jogadores'),
      0,
      cyan,
    )
    if (room.mode === 'squad' && room.myTeam != null)
      txt('SEU TIME  /  ' + teamNames[room.myTeam].toUpperCase(), l, 512, 25, teamInk[room.myTeam])
    txt('ARENA', l, 401, 17, cyan)
    txt(arenaNames[arenaId(room.arena)], l, 439, 29, gold)
    room.players.forEach((n, i) =>
      info(
        (room.mode === 'squad' ? teamNames[i % 2] : '0' + (i + 1)) + '     ' + n,
        i + 1,
        room.mode === 'squad' ? teamInk[i % 2] : white,
      ),
    )
  }
  if (on('pause')) {
    action('Continuar', 0, resume, true)
    action('Ajustar assento', 1, () => nav('calibrate'))
    action('Opções', 2, () => nav('options'))
    action(vr ? 'Controles   /   Segure Y em voo' : 'Controles', 3, () => nav('controls'))
    if (s.trial) {
      action('Reiniciar no hangar', 4, () => startRace(chosen))
      action('Percursos', 5, () => races(chosen))
      info(s.trial.course.name, 0, gold)
      info(s.trial.index + ' aros   /   ' + s.trial.points + ' pontos', 1)
      info('Voe pelo centro e ganhe 50 pontos extras.', 3)
      info('Tempo limite   ' + clockText(s.trial.course.targets[2]), 4, cyan)
      return
    }
    action('Sair da partida', 4, leave)
    info(ws ? 'A partida online continua em andamento.' : 'Simulação pausada.', 0, cyan)
    if (s.mode === 'squad') info('Seu time  /  ' + teamNames[s.teams[me]], 4, teamInk[s.teams[me]])
    info('Casco  ' + Math.ceil(player().hp) + '     •     Abates  ' + player().kills, 2)
  }
  if (on('options')) {
    let opts = [
      ['Música', 'volume'],
      ['Efeitos', 'effects'],
      ['Motores', 'engines'],
      ['Sensibilidade', 'sens'],
      ['Inverter direção Y', 'inv'],
      ['Mão esquerda', 'left'],
      ['Retenção por clique', 'tap'],
      ['Decolagem assistida', 'gasAuto'],
      ['Câmera externa', 'third'],
      ['Suavizar curvas assistidas', 'soft'],
      ['Rolagem livre', 'free'],
      ['Resolução', 'scale'],
      ['Pular replay', 'noReplay'],
      ...(!vr ? [['Desfoque no turbo', 'motion']] : []),
    ]
    opts.forEach(([n, k], i) => {
      let a = pref[k],
        number = typeof a === 'number'
      if (['engines', 'effects', 'volume'].includes(k)) {
        const x = l + (i % 2) * 536,
          y = 155 + Math.floor(i / 2) * 61
        const adjust = (delta) => {
          pref[k] = clamp(Math.round(pref[k] * 10) + delta, 0, 10) / 10
          save()
        }
        rect(x, y, 516, 55, '#102d41ef')
        txt(n, x + 18, y + 24, 19, white)
        txt(Math.round(a * 100) + '%', x + 332, y + 24, 19, cyan, 'right')
        rect(x + 18, y + 42, 314, 4, '#355569')
        rect(x + 18, y + 42, 314 * a, 4, cyan)
        btn('−', x + 350, y, 78, 55, () => adjust(-1), false, true)
        btn('+', x + 438, y, 78, 55, () => adjust(1), false, true)
        return
      }
      btn(
        n + '    ' + (number ? Math.round(a * 100) + '%' : a ? 'Sim' : 'Não'),
        l + (i % 2) * 536,
        155 + Math.floor(i / 2) * 61,
        516,
        55,
        () => {
          pref[k] = number
            ? k === 'scale'
              ? a >= 1
                ? 0.65
                : a < 0.8
                  ? 0.85
                  : 1
              : k === 'sens'
                ? a >= 1.8
                  ? 0.6
                  : a + 0.2
                : a > 0.95
                  ? 0
                  : a + 0.2
            : !a
          if (k === 'scale') saveSize()
          save()
          seat()
        },
        false,
        true,
      )
    })
    if (!vr)
      btn(
        'Luz e sombras    ' + (pref.cinema ? (pref.ultra ? 'Ultra' : 'Cinema') : 'Leve'),
        l + 315,
        619,
        390,
        55,
        () => {
          if (!pref.cinema) pref.cinema = true
          else if (!pref.ultra) pref.ultra = true
          else pref.ultra = pref.cinema = false
          save()
        },
        false,
        true,
      )
    btn('Controles', l + (vr ? 536 : 723), 619, vr ? 516 : 329, 55, () => nav('controls'), false, true)
  }
  if (on('controls')) {
    const list = [
          'Mouse ou setas   /   inclinar e rolar      •      W S   /   potência      •      A D   /   leme',
          'Clique esquerdo   /   atirar      •      Direito   /   segurar para travar e soltar para lançar',
          'Espaço   /   utilitário      •      E   /   trocar caixa      •      V   /   câmera      •      Esc   /   menu',
          'GameSir    •    esquerdo pilota, direito ajusta potência e leme, LB olha ao redor.',
          'RT atira, LT mira, RB usa o item, X troca, Y muda a câmera, Start abre o menu.',
          'Perseguir e cancelar • T no teclado, B no GameSir ou SEGUIR na tela.',
          'Toque    •    arraste à esquerda para pilotar. Arraste a barra para ajustar potência.',
          'Turbo • segure Shift, A no GameSir ou TURBO na tela. Solte para recarregar.',
        ]
    list.forEach((v, i) => txt(v, l, 214 + i * 54, 23, i % 3 === 0 ? cyan : white))
  }
  if (on('score')) {
    const squad = s.mode === 'squad'
    const title = squad
      ? (s.winner < 0 ? 'Empate' : 'Vitória • ' + teamNames[s.winner]) + '    ' + s.points.join(' × ')
      : 'Vitória de ' + s.planes[s.win].name
    txt(title, l, 177, 29, gold)
    if (s.mode) txt(s.result, l + 975, 177, 21, cyan, 'right')
    txt('PILOTO', l, 229, 20, cyan)
    const headers = s.mode
      ? [squad ? 'TIME' : 'TEMPO', 'ABATES', 'ASSIST.', 'MORTES']
      : ['POSSE', 'ROUBOS', 'ABATES', 'MORTES']
    headers.forEach((v, k) => txt(v, l + [316, 494, 690, 870][k], 229, 20, cyan))
    s.planes
      .filter((p) => !p.out)
      .sort(
        squad
          ? (a, b) => s.teams[a.i] - s.teams[b.i] || b.kills - a.kills
          : s.mode
            ? rank
            : (a, b) => b.hold - a.hold,
      )
      .forEach((p, i) =>
        (s.mode
          ? [
              p.name,
              squad ? teamNames[s.teams[p.i]] : fmt(Math.min(300, p.fell ?? s.time)),
              p.kills,
              p.assists,
              p.deaths,
            ]
          : [p.name, fmt(p.hold), p.steals, p.kills, p.deaths]
        ).forEach((v, k) =>
          txt(
            v,
            l + [0, 316, 494, 690, 870][k],
            268 + i * 40,
            23,
            p.i === me ? gold : squad ? teamInk[s.teams[p.i]] : white,
          ),
        ),
      )
    btn(
      ws && !room.host ? 'Aguardar revanche' : 'Revanche',
      l + 327,
      619,
      340,
      57,
      () => (ws ? room.host && send({ start: true }) : launch()),
      true,
    )
  }
  if (!on('pause')) btn(on('score') ? 'Hangar' : 'Voltar', l, 619, 296, 57, pause)
}
const hands = [],
  ray = new T.Raycaster(),
  axis = new V(0, 0, -1)
let recent = false,
  pressed = {},
  xrActive = false
function enterVR() {
  if (vr) return R.xr.getSession().end()
  if (!immersive) return show('Abra no navegador do Quest para entrar em VR')
  navigator.xr
    .requestSession('immersive-vr', { optionalFeatures: ['local-floor'] })
    .then(async (session) => {
      session.addEventListener('end', () => {
        inspect(false)
        rim.visible = false
        guidePress = null
        guideGuard = false
        vr = false
        cam.fov = 72
        cam.updateProjectionMatrix()
        ui.m.visible = false
        canvas.style.display = ''
        origin.position.set(0, 0, 0)
        origin.rotation.set(0, 0, 0)
        release()
        saveSize()
      })
      session.addEventListener('visibilitychange', () => release())
      session.addEventListener('inputsourceschange', () => release())
      rig.rotation.set(0, 0, 0)
      await R.xr.setSession(session)
      R.xr.setFoveation(0.65)
      vr = true
      recent = true
      canvas.style.display = 'none'
      nav('home')
      R.xr.getReferenceSpace()?.addEventListener('reset', () => {
        recent = true
        release()
      })
    })
    .catch(() => show('Não foi possível abrir a sessão XR'))
}
for (let i = 0; i < 2; i++) {
  let pose = R.xr.getControllerGrip(i),
    aim = R.xr.getController(i),
    glove = group(rig),
    arm = group(rig)
  origin.add(pose, aim)
  let laser = mesh(aim, box, lit(0x7dffff), 0, 0, -0.78, 0.002, 0.002, 1.55)
  const cursor = mesh(aim, sphere, lit(0x43ffee), 0, 0, -1, 0.018, 0.018, 0.018)
  cursor.visible = false
  let h = { pose, aim, glove, arm, laser, cursor, hold: false, buttons: [], stick: false }
  aim.addEventListener('connected', (e) => (h.src = e.data))
  aim.addEventListener('disconnected', () => {
    h.src = null
    h.hold = false
    h.trackStart = null
    h.buttons = []
    release()
  })
  hands.push(h)
  glove.visible = arm.visible = false
}
function recenter() {
  if (!vr) return
  let pose = R.xr.getFrame()?.getViewerPose(R.xr.getReferenceSpace())?.transform
  if (!pose) {
    recent = true
    return
  }
  let q = new T.Euler().setFromQuaternion(new T.Quaternion().copy(pose.orientation), 'YXZ')
  origin.rotation.set(0, -q.y, 0)
  origin.position.copy(pose.position).applyQuaternion(origin.quaternion).negate()
  release()
}
function pulse(h) {
  h.src?.gamepad?.hapticActuators?.[0]?.pulse?.(0.32, 55)
}
let guidePress = null, guideGuard = false
function questShortcut(){
  const left = hands.find(h => h.src?.handedness === 'left' && h.aim.visible)
  const down = left?.src.gamepad?.buttons[5]?.pressed
  if (on('controls') || guideGuard) {
    const exit = on('controls') && down && guidePress === null
    guidePress = down ? -1 : null
    let busy = false
    for (const h of hands) {
      h.laser.visible = h.cursor.visible = false
      const pad = h.src?.gamepad
      if (!pad || !h.aim.visible) continue
      h.buttons = pad.buttons.map(q => q.pressed)
      if (pad.buttons[0]?.value > .2 || h.buttons[4] ||
          (h.src.handedness === 'right' && h.buttons[5]) ||
          Math.hypot(pad.axes[2],pad.axes[3]) > .25) busy = true
    }
    if (exit) {
      pulse(left)
      pause()
      guideGuard = busy
    } else if (guideGuard && !busy) guideGuard = false
    return true
  }
  if (!down) {
    const short = guidePress > 0 && left && fly()
    guidePress = null
    if (short) { pause(); return true }
  } else if (fly() && !replay && !exploring) {
    guidePress ??= left.buttons[5] ? -1 : performance.now()
    if (guidePress > 0 && performance.now() - guidePress >= 600) {
      guidePress = -1
      back = 'fly'
      nav('controls')
      pulse(left)
      for(const h of hands) h.laser.visible = h.cursor.visible = false
      return true
    }
  }
  return false
}
function vrInput(c, dt) {
  if (!vr) return
  if (recent && R.xr.getFrame()) {
    recent = false
    recenter()
  }
  if (questShortcut()) return
  let hasTrigger = false
  let hovered = -1
  let lateral = 0,
    depth = 0,
    height = 0,
    turn = 0
  rim.visible = false
  for (const h of hands) h.cursor.visible = false
  for (let h of hands) {
    let src = h.src,
      b = src?.gamepad
    if (!b || !h.aim.visible) {
      walk.release(h)
      h.trackStart = null
      if (h.hold) c.cancel = true
      h.hold = false
      h.glove.visible = h.arm.visible = h.laser.visible = false
      continue
    }
    let left = src.handedness === 'left',
      main = left === pref.left,
      btns = b.buttons.map((q) => q.pressed),
      hit = (i) => btns[i] && !h.buttons[i]
    let x = dead(b.axes[2]),
      y = dead(b.axes[3])
    const touring = exploring
    if (touring) {
      if (hit(5)) inspect(false)
      else if (left) {
        lateral = x
        depth = y
        if (hit(4)) walk.reset()
      } else {
        turn = x
        height = y
      }
    } else if (left && hit(5) && guidePress === null) pause()
    if (fly() && replay?.watch && left && hit(4)) switchView(-1)
    if (left && fly() && !replay) c.turbo = !!btns[4]
    const dock = on('jets')
    h.laser.visible = (ui.m.visible || dock) && (!fly() || !!replay)
    if (h.laser.visible) {
      h.aim.updateWorldMatrix(true, false)
      ui.m.updateWorldMatrix(true, false)
      const m = h.aim.matrixWorld
      ray.ray.origin.setFromMatrixPosition(m)
      ray.ray.direction.copy(axis).transformDirection(m)
      const panelHit = !touring && ui.m.visible && ray.intersectObject(ui.m)[0]
      const uv = panelHit?.uv
      const index = uv ? at(uv.x * 1280, (1 - uv.y) * 720) : -1
      const blocked =
        uv &&
        (dock ? uv.x * 1280 < 448 : on('home') ? uv.x * 1280 < 458 : !on('calibrate') || uv.x * 1280 < 360)
      const result = dock ? walk.drag(h, btns[0], hit(0) && !blocked, ray.ray) : null
      let length = blocked ? panelHit.distance : 1.35
      if (result?.holding || (result?.over && !blocked)) {
        preview += result.delta
        if (result.holding && hit(0)) pulse(h)
        rim.visible = true
        rim.material.color.set(result.holding ? 0xffbd36 : 0x36fafa)
        length = result.distance > 0 ? Math.min(result.distance, 38) : 1.35
        h.cursor.visible = result.over
        h.cursor.position.z = -length
        h.cursor.scale.setScalar(Math.max(0.014, length * 0.005))
      } else if (index >= 0) {
        hovered = index
        if (hit(0)) {
          pulse(h)
          activate(index)
        }
      }
      h.laser.position.z = -length * 0.5
      h.laser.scale.set(Math.max(0.002, length * 0.00066), Math.max(0.002, length * 0.00066), length)
      if (!touring) {
        if (Math.abs(y) > 0.6 && !h.scroll) cycle(y > 0 ? 1 : -1)
        h.scroll = Math.abs(y) > 0.6
        if (!left && hit(4) && !on('calibrate')) {
          if (fly() && replay?.watch) switchView(1)
          else activate(focus < 0 ? 0 : focus)
        }
        if (!left && hit(5)) pause()
      }
    }
    let active = (fly() && !replay) || on('calibrate')
    if (!h.pose.visible) h.hold = false

    if (active && h.pose.visible) {
      let v = h.pose.position
        .clone()
        .applyQuaternion(origin.quaternion)
        .add(origin.position)
        .sub(cabin.position)
      let target = main ? stick : throttle,
        tip = main
          ? new V(0, 0.201, 0).applyQuaternion(stick.quaternion).add(stick.position)
          : throttle.position.clone().add(new V(0, 0.113, 0))
      let close = h.pose.visible && v.distanceTo(tip) < 0.115
      if (pref.tap && hit(1) && h.hold) {
        h.hold = false
        h.latched = false
      } else if (!h.hold && close && hit(1)) {
        h.hold = true
        h.pitch = stick.rotation.x / 0.46
        h.roll = -stick.rotation.z / 0.46
        h.latched = pref.tap
        h.start = v.clone()
        h.val = main ? [stick.rotation.z, stick.rotation.x] : [gas]
        pulse(h)
      }
      if (h.hold && ((!btns[1] && !h.latched) || v.distanceTo(tip) > 0.44)) {
        h.hold = false
        pulse(h)
      }
      h.close = close
      if (main) {
        c.fire = btns[0]
        if (h.hold) {
          let delta = v.sub(h.start),
            curve = (x) =>
              Math.abs(x) < 0.04 ? 0 : Math.sign(x) * Math.pow((Math.abs(x) - 0.04) / 0.96, 1.24)
          let k = 1 - Math.exp(-dt * 30)
          h.roll = (h.roll || 0) * (1 - k) + k * curve(clamp(delta.x * 8 * pref.sens - h.val[0] / 0.46))
          h.pitch = (h.pitch || 0) * (1 - k) + k * curve(clamp(delta.z * 8 * pref.sens + h.val[1] / 0.46))
          c.roll = h.roll
          c.pitch = h.pitch
        } else {
          c.roll = x
          c.pitch = y
        }
      } else {
        hasTrigger = true
        c.aim = btns[0] || b.buttons[0]?.value > 0.35
        c.yaw = x
        if (h.hold) gas = clamp(h.val[0] + (h.start.z - v.z) * 4.2, 0, 1)
        else gas = clamp(gas - y * dt * 0.7, 0, 1)
      }
      if (!left) {
        c.use = btns[4]
        if (fly() && !replay) {
          if (hit(5)) h.trackStart = tm
          if (h.trackStart != null) {
            c.swap = btns[5] && tm - h.trackStart >= 0.38
            if (!btns[5]) {
              if (tm - h.trackStart < 0.38) followTap = true
              h.trackStart = null
            }
          }
        }
      }
    }
    h.buttons = btns
  }
  if (exploring) walk.move(lateral, depth, height, turn, cam.getWorldDirection(new V()), dt)
  if (!on('jets')) rim.visible = false
  if (!hasTrigger && prevAim) c.cancel = true
  if (hovered >= 0) focus = hovered
}
function poseHands(dt, inside) {
  const handle = grips[pref.j].userData.shadow,
    power = powers[pref.j].userData.shadow
  handle.value = power.value = 0
  for (const h of hands) {
    const b = h.src?.gamepad
    if (!vr || !b || !h.pose.visible || !h.aim.visible || !(inside || on('home') || on('jets'))) {
      h.glove.visible = h.arm.visible = h.cursor.visible = false
      if (!vr) h.laser.visible = false
      continue
    }
    const left = h.src.handedness === 'left',
      sign = left ? -1 : 1,
      main = left === pref.left
    const button = (i) => b.buttons[i]?.value ?? 0
    const held = h.hold && inside
    const hand = h.glove
    hand.visible = h.arm.visible = true
    if (held) {
      const target = main ? stick : throttle
      hand.position
        .set(0, main ? 0.201 : 0.115, 0)
        .applyQuaternion(target.quaternion)
        .add(target.position)
        .add(cabin.position)
      hand.quaternion.copy(target.quaternion)
      if (!main) hand.rotateZ((sign * Math.PI) / 2)
      ;(main ? handle : power).value = 1
    } else {
      freePalm(hand, origin, h.pose, h.aim, sign)
    }
    h.animate(
      sign,
      button(0),
      button(1),
      b.buttons.slice(3).some((v) => v.touched) ? 1 : 0,
      held,
      !main,
      h.close && inside,
      dt,
    )
  }
}
function at(x, y) {
  return buttons.findIndex((b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h)
}
function cycle(d) {
  if (buttons.length) {
    focus = (focus + d + buttons.length) % buttons.length
    fx(520, 600, 0.06, 0.08)
  }
}
let dead = (v) => (Math.abs(v || 0) < 0.09 ? 0 : v)
function input(dt) {
  let c = { roll: 0, pitch: 0, yaw: 0, soft: pref.soft, free: pref.free, manual: !pref.gasAuto }
  if (vr) vrInput(c, dt)
  else {
    let b = [...navigator.getGamepads()].find((q) => q?.connected)
    if (b) {
      let a = b.axes.map(dead),
        bt = b.buttons.map((x) => x.pressed),
        hit = (i) => bt[i] && !pressed[i]
      pad = true
      if (hit(9)) pause()
      if (fly() && replay?.watch) {
        if (hit(4) || hit(14)) switchView(-1)
        if (hit(5) || hit(15) || hit(0)) switchView(1)
        if (hit(1)) pause()
      } else if (!fly() || replay) {
        let y = bt[13] || a[1] > 0.5 || bt[15] ? 1 : bt[12] || a[1] < -0.5 || bt[14] ? -1 : 0
        if (y && !pressed.dir) cycle(y)
        bt.dir = y
        if (hit(0)) activate(focus < 0 ? 0 : focus)
        if (hit(1)) pause()
      } else {
        c.roll = a[0]
        c.pitch = a[1]
        if (bt[4]) {
          viewYaw = -a[2] * 2
          viewPitch = -a[3]
        } else {
          viewYaw = viewPitch = 0
          c.yaw = a[2]
          gas -= a[3] * dt * 0.68
        }
        c.turbo = bt[0]
        c.fire = bt[7]
        c.aim = bt[6]
        c.use = bt[5]
        c.swap = bt[2]
        if (hit(1)) followTap = true
        if (hit(3)) toggle()
      }
      pressed = bt
    } else pad = false
    if (fly()) {
      for (let t of Object.values(touch)) {
        if (t.k === 'joy') {
          c.roll = clamp((t.x - t.a) / 82)
          c.pitch = clamp((t.y - t.b) / 82)
        } else if (t.k === 'gas') gas = clamp((562 - t.y) / 250, 0, 1)
        else if (t.k === 'rudder') c.yaw = clamp((t.x - t.a) / 85)
        else if (t.k === 'look') {
          viewYaw = clamp((t.x - t.a) / 160) * 2
          viewPitch = clamp((t.y - t.b) / 170)
        } else c[t.k] = true
      }
      c.turbo = !!(c.turbo || keys.ShiftLeft || keys.ShiftRight)
      c.fire = !!(c.fire || pointer || keys.KeyF)
      c.aim = !!(c.aim || lock)
      c.use = !!(c.use || keys.Space)
      c.swap = !!(c.swap || keys.KeyE)
      gas = clamp(gas + ((keys.KeyW || 0) - (keys.KeyS || 0)) * dt * 0.75, 0, 1)
      c.yaw = clamp(c.yaw + (keys.KeyD || 0) - (keys.KeyA || 0))
      c.pitch = clamp(c.pitch + mouse.y + (keys.ArrowDown || 0) - (keys.ArrowUp || 0))
      c.roll = clamp(c.roll + mouse.x + (keys.ArrowRight || 0) - (keys.ArrowLeft || 0))
      mouse.x *= Math.exp(-dt * (pref.free ? 10 : 2.8))
      mouse.y *= Math.exp(-dt * (pref.free ? 10 : 2.8))
    }
  }
  c.gas = gas
  if (pref.inv) c.pitch *= -1
  if (fly() && replay?.watch) return { cancel: true, gas: pref.gasAuto ? 0.84 : 0 }
  if (fly() && s.trial) {
    followTap = false
    c.fire = c.aim = c.use = c.swap = false
    return c
  }
  if (fly() && !replay && !player().dead) {
    const p = player()
    const notice = pilotAssist.update(s, p, c, dt, followTap)
    if (notice) show(notice)
    if (c.cancel) {
      if (!cancelAim) nextSend = 0
      cancelAim = true
      p.lock = 0
      p.target = -1
    }
    if (cancelAim) {
      if (!c.aim) cancelAim = false
      c.aim = false
      c.cancel = true
    }
    if (c.use && !prevUse && p.item < 1)
      show(p.miss ? 'Míssil • segure ' + missileKey() : 'Sem item • colete uma caixa')
    if (c.aim && !prevAim && !p.miss) show('Sem míssil • procure a caixa vermelha')
    if (!c.aim && prevAim && p.miss && p.lock < 1 && !c.cancel && !notice)
      show(p.lock ? 'Segure até completar o círculo' : 'Mire em um rival a menos de 850 m')
    prevAim = !!c.aim
    if (c.use && !prevUse && p.item > 0) useUntil = tm + 0.1
    prevUse = !!c.use
    if (tm < useUntil) c.use = true
  }
  followTap = false
  return c
}
function toggle() {
  pref.third = !pref.third
  save()
}
addEventListener('keydown', (e) => {
  if (clips.open) {
    if (e.code === 'Escape') {
      e.preventDefault()
      clips.close()
    }
    return
  }
  if (e.repeat) return
  if (e.code === 'Escape' || e.code === 'KeyP') {
    pause()
    return
  }
  if (!fly()) {
    if (on('online') && /^[a-f0-9]$/i.test(e.key)) code = (code + e.key.toUpperCase()).slice(-4)
    if (e.code === 'Backspace') code = code.slice(0, -1)
    if (['ArrowUp', 'ArrowLeft'].includes(e.code)) cycle(-1)
    if (['ArrowDown', 'ArrowRight'].includes(e.code)) cycle(1)
    if (e.code === 'Enter') activate(focus < 0 ? 0 : focus)
    return
  }
  if (replay?.watch) {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') switchView(-1)
    if (e.code === 'ArrowRight' || e.code === 'KeyD' || e.code === 'Enter') switchView(1)
    return
  }
  if (replay && e.code === 'Enter' && !e.repeat && tm - replay.start > 0.48) replay.skip = true
  if (!vr && !e.repeat && e.code === 'KeyT') followTap = true
  if (!vr && e.code === 'KeyV') toggle()
  if (!vr && e.code === 'KeyC') viewYaw = viewPitch = 0
  keys[e.code] = 1
  if (e.altKey) look = true
})
addEventListener('keyup', (e) => {
  keys[e.code] = 0
  if (!e.altKey && look) {
    look = false
    viewYaw = viewPitch = 0
  }
})
addEventListener('blur', () => {
  release()
  keys = {}
  touch = {}
  mouse = { x: 0, y: 0 }
})
canvas.oncontextmenu = (e) => e.preventDefault()
const coords = (e) => {
  let k = fly() ? 1 : Math.max(1, 1220 / canvas.width)
  return [(e.clientX / innerWidth) * canvas.width * k, (e.clientY / innerHeight) * 720 * k]
}
canvas.onpointerdown = (e) => {
  init()
  let [x, y] = coords(e),
    i = at(x, y)
  if (mobile && !vr && !document.fullscreenElement && (!immersive || !on('home')))
    document.documentElement
      .requestFullscreen?.()
      .then(() => screen.orientation?.lock?.('landscape'))
      .catch(() => {})
  if (i >= 0) {
    activate(i)
    return
  }
  if (!fly() || replay?.watch) return
  if (e.pointerType === 'touch') {
    canvas.setPointerCapture(e.pointerId)
    if (!s.trial && Math.hypot(x - (W - 236), y - 290) < 54) {
      followTap = true
      return
    }
    let k =
      x < 113
        ? 'gas'
        : x < X
          ? 'joy'
          : Math.hypot(x - (W - 96), y - 290) < 62
            ? 'turbo'
            : s.trial
              ? 'rudder'
              : x > W - 180 && y > 487
                ? 'fire'
                : x > W - 318 && y > 488
                  ? 'aim'
                  : x > W - 165 && y > 350
                    ? 'use'
                    : x > W - 319 && y > 350
                      ? 'swap'
                      : 'look'
    touch[e.pointerId] = { k, x, y, a: x, b: y }
  } else {
    if (!document.pointerLockElement) canvas.requestPointerLock?.()?.catch(() => {})
    if (e.button === 0) pointer = true
    if (e.button === 2) lock = true
  }
}
canvas.onpointermove = (e) => {
  let [x, y] = coords(e),
    t = touch[e.pointerId]
  if (t) {
    t.x = x
    t.y = y
    return
  }
  if (!fly()) {
    focus = at(x, y)
    canvas.style.cursor = focus >= 0 ? 'pointer' : 'default'
    return
  }
  if (e.pointerType === 'touch') return
  if (look) {
    viewYaw = clamp(viewYaw - e.movementX * 0.005, -2.55, 2.55)
    viewPitch = clamp(viewPitch - e.movementY * 0.005)
  } else if (document.pointerLockElement || pointer) {
    mouse.x = clamp(mouse.x + e.movementX * 0.013 * pref.sens)
    mouse.y = clamp(mouse.y + e.movementY * 0.013 * pref.sens)
  }
}
canvas.onpointerup = canvas.onpointercancel = (e) => {
  if (touch[e.pointerId]?.k === 'look') viewYaw = viewPitch = 0
  delete touch[e.pointerId]
  if (e.button === 0) pointer = false
  if (e.button === 2) lock = false
}
function calibrate() {
  buttons = []
  let a = pref.seat[pref.j]
  for (let [i, k, n] of [
    [0, 'y', 'Altura'],
    [1, 'z', 'Distância'],
    [2, 'x', 'Lateral'],
    [3, 'h', 'Manche ↕'],
    [4, 'd', 'Manche ↔'],
  ]) {
    let y = 100 + i * 74
    rect(28, y, 314, 64, '#081f30ed')
    txt(n, 42, y + 32, 19)
    txt(Math.round((a[k] || 0) * 100) + ' cm', 208, y + 32, 16, cyan, 'right')
    for (let d of [-1, 1])
      btn(
        d > 0 ? '+' : '−',
        219 + (d + 1) * 30,
        y + 5,
        54,
        54,
        () => {
          a[k] = clamp((a[k] || 0) + 0.01 * d, -0.14, 0.14)
          seat()
          save()
        },
        false,
        true,
      )
  }
  btn(
    'Restaurar ajustes da cabine',
    28,
    487,
    314,
    46,
    () => {
      pref.seat[pref.j] = {}
      save()
      seat()
    },
    false,
    true,
  )
  txt('Quest • centralização pelo sistema', 28, 550, 15, muted)
  btn('Concluir', 28, 565, 314, 58, () => nav(back), true)
}
function fmt(n) {
  return Math.floor(Math.ceil(n) / 60) + ':' + String(Math.ceil(n) % 60).padStart(2, '0')
}
let nextDash = 0
function drawDash(p) {
  g = dash.x
  let j = p.j,
    accent = ['#72dbff', '#ff654a', '#ffd04b', '#38fdd2', '#ffca44'][j],
    screen = ['#081c32', '#210e1a', '#18160c', '#021e22', '#081620'][j]
  rect(0, 0, 960, 248, screen)
  const rx = 480,
    ry = 124
  const race = s?.trial,
    secondary = p.nitro
  const gauges = ['KM/H', 'ALT M', race ? 'AROS' : 'CASCO', race ? 'SEG' : 'CALOR']
  for (let i = 0; i < 4; i++) {
    let x = i < 2 ? 17 : 672,
      y = i % 2 ? 122 : 10,
      v = [
        p.speed * 3.6,
        Math.max(0, p.y - ground(p.x, p.z, s?.arena)),
        race ? race.index : p.hp,
        race ? Math.ceil(race.course.targets[2] - Math.max(0, s.time)) : 100 * p.heat,
      ][i],
      f = clamp(
        v /
          [max[j] * 3.6, 1500, race ? race.course.gates.length : hp[j], race ? race.course.targets[2] : 100][
            i
          ],
        0,
        1,
      )
    let tint = race
      ? i === 3 && v < 10
        ? red
        : accent
      : (i === 3 && f > 0.78) || (i === 2 && f < 0.3)
        ? red
        : accent
    if (j === 2) {
      let side = i < 2 ? 1 : -1,
        dial = x + (i < 2 ? 41 : 222),
        center = y + 52,
        a = 2.4 + 4.62 * f
      rect(x, y, 270, 104, '#070805')
      ring(dial, center, 36, '#5e4b2f', 7, 2.4, 7.02)
      ring(dial, center, 36, tint, 7, 2.4, a)
      line(dial, center, dial + Math.cos(a) * 27, center + Math.sin(a) * 27, white, 4)
      txt(gauges[i], dial + side * (i === 3 ? 77 : 103), center - 26, 21, tint, 'center')
      txt(
        Math.round(v),
        dial + side * (i === 3 ? 76 : 103),
        center + 18,
        48,
        white,
        'center',
        900,
        'monospace',
      )
    } else {
      let pad = i === 3 ? 39 : 8
      if (j === 3) {
        let skew = i < 2 ? 1 : -1
        line(x + 139 - skew * 119, y + 77, x + 139 + skew * 119, y + 77, '#24545c', 5)
        line(x + 139 - skew * 119, y + 77, x + 139 - skew * 119 + skew * 238 * f, y + 77, tint, 7)
        ring(x + 139 - skew * 119 + skew * 238 * f, y + 77, 8, white, 4)
      } else if (j === 1) {
        for (let k = 0; k < 16; k++)
          line(
            x + pad + 4 + k * 14,
            y + 86,
            x + pad + 13 + k * 14,
            y + 68,
            k < Math.round(16 * f) ? tint : '#562733',
            8,
          )
        rect(x + pad, y + 14, 4, 37, tint)
      } else {
        rect(x, y, 271, 99, '#000711aa')
        rect(x + pad, y + 73, 218, 10, '#23405c')
        rect(x + pad, y + 73, 218 * f, 10, tint)
        for (let t = 0; t <= 10; t++) rect(x + pad + 21.8 * t, y + 70, 2, 16, white)
      }
      txt(gauges[i], x + pad + 9, y + 33, 24, tint)
      txt(Math.round(v), x + 261, y + 33, 51, white, 'right', 900, 'monospace')
    }
  }
  for (let k of [-1, 1]) {
    let x = rx + k * 151
    if (j === 2 || j === 0) {
      ring(x, 121, 28, '#627381', 4)
      ring(x, 121, 25, accent, 5, 2.35, 2.36 + (k < 0 ? gas : secondary) * 4.72)
      let a = 2.35 + (k < 0 ? gas : secondary) * 4.72
      line(x, 121, x + 20 * Math.cos(a), 121 + 20 * Math.sin(a), white, 4)
    } else
      for (let t = 0; t < 13; t++)
        rect(x - 10, 190 - t * 12, 20, 8, t < (k < 0 ? gas : secondary) * 13 ? accent : '#48535d')
    txt(k < 0 ? 'POT' : 'NITRO', x, 30, k < 0 ? 20 : 15, accent, 'center')
    txt(Math.round((k < 0 ? gas : secondary) * 100), x, 215, 22, white, 'center')
  }
  for (let r of [48, 86, 113]) ring(rx, ry, r, accent + '76', 2)
  for (let t = 0; t < 32; t++) {
    let a = (t * tau) / 32,
      dx = Math.sin(a),
      dy = -Math.cos(a)
    line(rx + dx * 105, ry + dy * 105, rx + dx * 112, ry + dy * 112, accent, 2)
  }
  line(rx - 111, ry, rx + 111, ry, accent + '65')
  line(rx, ry - 111, rx, ry + 111, accent + '65')
  txt('▲', rx, ry, 28, white, 'center')
  if (s)
    for (let a of s.trial
      ? s.trial.course.gates.slice(s.trial.index, s.trial.index + 3)
      : [...s.planes, ...(!s.mode && s.king < 0 ? [s.crown] : [])]) {
      if (p.i === a.i || a.out || a.dead) continue
      let v = vec(a)
        .sub(p)
        .applyAxisAngle(new V(0, 1, 0), -p.yaw)
      v.y = 0
      v.multiplyScalar(0.052).clampLength(0, 107)
      let k = s.trial ? a === s.trial.course.gates[s.trial.index] : a.i === s.king || a.i === undefined
      ring(
        rx + v.x,
        ry + v.z,
        k ? 10 : 6,
        k ? gold : s.trial ? cyan : s.mode === 'squad' ? teamInk[s.teams[a.i]] : red,
        6,
      )
    }

  dash.tex.needsUpdate = true
}
function missileKey() {
  return vr ? (pref.left ? 'GAT. DIR.' : 'GAT. ESQ.') : mobile && !pad ? 'SEGURE' : pad ? 'LT' : 'MOUSE DIR.'
}
const sightCache = Array.from({ length: 8 }, () => ({ until: 0 }))
function visualCloud(p, a, t, arena) {
  const entry = sightCache[a.i]
  if (!entry) return obscured(p, a, t, arena)
  if (
    entry.until <= tm ||
    entry.arena !== arena ||
    Math.abs(t - entry.time) > 0.15 ||
    Math.abs(p.x - entry.x) + Math.abs(p.z - entry.z) + Math.abs(p.y - entry.y) > 32 ||
    Math.abs(a.x - entry.ax) + Math.abs(a.y - entry.ay) + Math.abs(a.z - entry.az) > 32
  ) {
    entry.arena = arena
    entry.time = t
    entry.until = tm + 0.064
    entry.x = p.x
    entry.y = p.y
    entry.z = p.z
    entry.ax = a.x
    entry.ay = a.y
    entry.az = a.z
    entry.value = obscured(p, a, t, arena)
  }
  return entry.value
}
// Keep contrast over bright clouds without painting opaque tiles on the glass.
function glassLabel(text, x, y, size, color, align = 'center') {
  g.font = '800 ' + size + 'px Arial'
  g.textAlign = align
  g.textBaseline = 'middle'
  g.strokeStyle = '#03121edb'
  g.lineWidth = 3
  g.lineJoin = 'round'
  g.strokeText(text, x, y)
  g.fillStyle = color
  g.fillText(text, x, y)
}
let lastScore = '',
  scoreUntil = 0
function glassScore(p, msg) {
  const squad = s.mode === 'squad',
    team = s.teams?.[me]
  const score = squad ? s.points.join('/') : s.mode === 'last' ? s.planes.filter(alive).length : s.king
  if (score !== lastScore) {
    lastScore = score
    scoreUntil = tm + 2.2
  }
  const emphasis = Math.max(
    clamp((scoreUntil - tm) * 2, 0, 1),
    clamp(3 - p.age, 0, 1),
    clamp(11 - s.left, 0, 1),
  )
  g.save()
  g.globalAlpha = 0.26 + 0.34 * emphasis
  rect(X - 224, 9, 448, 40, ink)
  g.globalAlpha = 0.89 + 0.11 * emphasis
  if (squad) {
    for (const t of [team, 1 - team]) {
      const self = t === team,
        x = X + (self ? -213 : 63),
        color = teamInk[t]
      glassLabel((self ? 'VOCÊ • ' : '') + teamNames[t].toUpperCase(), x, 26, self ? 16 : 17, color, 'left')
      glassLabel(s.points[t], x + (self ? 175 : 149), 26, 21, white, 'right')
      let i = 0
      for (const q of s.planes)
        if (s.teams[q.i] === t) {
          rect(x + i * 32, 41, 27, 3, alive(q) ? color : '#041526aa')
          i++
        }
    }
    glassLabel(fmt(s.left), X + 5, 29, 23, s.left <= 10 ? gold : white)
  } else {
    glassLabel(
      s.mode === 'last' ? score + ' NO AR  /  ' + Math.ceil(s.radius) + ' m' : msg,
      X - 191,
      29,
      20,
      s.mode === 'last' ? cyan : gold,
      'left',
    )
    glassLabel(fmt(s.left), X + 191, 29, 23, white, 'right')
    if (s.mode === 'last') rect(X - 224, 47, (448 * s.radius) / 4000, 2, gold)
  }
  g.restore()
}
function combat(p, inside) {
  if (s.trial) return raceHUD(p, inside)
  let own = s.king === me,
    goal = s.planes[s.king] || s.crown,
    d = dist(goal, p)
  let center = X,
    cy = inside || !pref.third ? Y : Y - 66
  if (!inside) {
    g.shadowColor = '#00111e'
    g.shadowBlur = 5
  }
  ring(center, cy, 19, cyan, 2)
  ring(center, cy, 2, white)
  for (let u of [-1, 1]) line(center + u * 12, cy, center + u * 31, cy, cyan, 2)
  if (p.vx != null && p.speed > 15 && !look && !viewPitch && !viewYaw) {
    const v = track(p).applyQuaternion(rot(p).invert())
    if (!inside)
      v.applyQuaternion(camRig.quaternion.clone().invert()).applyQuaternion(cam.quaternion.clone().invert())
    const f = inside ? 994 : H / (2 * Math.tan((cam.fov * Math.PI) / 360))
    if (v.z < -0.5) {
      const x = X - (f * v.x) / v.z,
        y = Y + (f * v.y) / v.z
      if (Math.hypot(x - center, y - cy) > 27 && y > 95 && y < H - 82) {
        ring(x, y, 7, gold, 2)
        for (const sign of [-1, 1]) line(x + sign * 7, y, x + sign * 16, y, gold, 2)
        line(x, y - 7, x, y - 13, gold, 2)
      }
    }
    if (Math.abs(p.load - 1) > 0.35) txt(p.load.toFixed(1) + ' G', center + 52, cy - 36, 16, gold)
  }
  if (p.wx != null && !p.dead && p.age > 3 && !s.trial) {
    const cross = new V(p.wx, p.wy, p.wz).applyQuaternion(rot(p).invert()).x
    if (Math.abs(cross) > 1.5 || p.wake > 0.3 || p.wy > 1.6) {
      const label =
        p.wake > 0.3
          ? 'ESTEIRA'
          : p.wy > 1.6
            ? 'CORRENTE ↑'
            : 'VENTO ' + (cross < 0 ? '← ' : '→ ') + Math.round(Math.abs(cross) * 3.6) + ' km/h'
      txt(label, center, cy + 53, 15, p.wake > 0.3 ? gold : white, 'center')
    }
  }
  if (command.aim && p.miss) {
    const msg =
      p.lock >= 1
        ? 'TRAVADO • SOLTE PARA LANÇAR'
        : p.lock
          ? 'SEGURE • ' + Math.floor(p.lock * 100) + '%'
          : pilotAssist.id >= 0 && dist(p, s.planes[pilotAssist.id]) >= 850
            ? 'APROXIME-SE • 850 m'
            : 'ALINHE A MIRA • ATÉ 850 m'
    rect(center - 173, cy + 44, 346, 33, '#03162bea')
    txt(msg, center, cy + 61, 19, p.lock >= 1 ? gold : white, 'center')
  }
  if (p.lock) ring(center, cy, 36, gold, 5, -Math.PI / 2, -Math.PI / 2 + tau * p.lock)
  if (inside || (!look && !viewPitch && !viewYaw)) {
    g.save()
    g.translate(center, cy)
    g.globalAlpha *= clamp(Math.cos(p.pitch) * 4, 0, 1)
    g.rotate(-p.bank)
    let pitchY = clamp(p.pitch * 145, -108, 108)
    for (let sign of [-1, 1]) {
      line(sign * 52, pitchY, sign * 121, pitchY, '#85fff5c9', 1.5)
      line(sign * 121, pitchY, sign * 121, pitchY + 7, '#85fff5c9', 1.5)
      for (let h = -1; h <= 1; h += 2)
        line(sign * 73, pitchY + 35 * h, sign * 91, pitchY + 35 * h, '#85fff5aa', 1.5)
    }
    g.restore()
  }
  let msg = own ? 'VOCÊ É O REI' : s.king < 0 ? 'COROA LIVRE' : goal.name.toUpperCase()
  const visor = inside && vr
  if (visor) glassScore(p, msg)
  else {
    rect(X - 189, 18, 378, 56, '#041b2ce6')
    if (s.mode === 'squad') {
      const team = s.teams[me]
      for (const [slot, t] of [team, 1 - team].entries()) {
        const x = X - 175 + slot * 121
        if (!slot) rect(x - 7, 22, 115, 48, teamInk[t])
        const inkTeam = slot ? teamInk[t] : ink
        txt(slot ? 'RIVAL' : 'SEU TIME', x, 32, 13, inkTeam)
        txt(teamNames[t].toUpperCase(), x, 49, 16, inkTeam)
        txt(s.points[t], x + 100, 43, 19, inkTeam, 'right')
        let index = 0
        for (const q of s.planes)
          if (s.teams[q.i] === t) {
            rect(x + index * 25, 61, 21, 4, alive(q) ? inkTeam : slot ? '#546271' : '#ffffff55')
            index++
          }
      }
    } else if (s.mode === 'last') {
      txt(s.planes.filter(alive).length + ' NO AR  /  ' + Math.ceil(s.radius) + ' m', X - 171, 47, 21, cyan)
      rect(X - 189, 71, (378 * s.radius) / 4000, 3, gold)
    } else txt(msg, X - 173, 47, 22, gold)
    txt(fmt(s.left), X + 167, 47, 30, white, 'right')
  }
  const tracked = s.planes[pilotAssist.id]
  let marker = (a, k, label) => {
    if (!k && a.j != null && visualCloud(p, a, s.time, s.arena)) return
    let v = vec(a).sub(p).applyQuaternion(rot(p).invert())
    if (!inside)
      v.applyQuaternion(camRig.quaternion.clone().invert())
        .sub(cam.position)
        .applyQuaternion(cam.quaternion.clone().invert())
    let h = inside ? (960 * 1.16) / 1.12 : H / (2 * Math.tan((cam.fov * Math.PI) / 360))
    let x = (v.x * h) / Math.max(1, -v.z),
      y = (-v.y * h) / Math.max(1, -v.z)
    if (v.z >= 0 && !k && s.mode) return
    if (v.z >= 0 && k) {
      x = (v.x >= 0 ? 1 : -1) * W
      y = H * 0.4
    }
    let m = Math.max(Math.abs(x) / (X - 76), Math.abs(y) / (Y - 110), 1)
    if (m > 1 && !k) return
    let u = X + x / m,
      b = Y + y / m,
      c =
        s.mode === 'squad' && a.j != null
          ? teamInk[s.teams[a.i]]
          : a === tracked
            ? '#66ffad'
            : k
              ? gold
              : a.type !== undefined
                ? cyan
                : red
    if (m > 1) {
      g.save()
      g.translate(u, b)
      g.rotate(Math.atan2(y, x))
      g.fillStyle = gold
      g.beginPath()
      g.moveTo(16, 0)
      g.lineTo(-11, -11)
      g.lineTo(-5, 0)
      g.lineTo(-11, 11)
      g.fill()
      g.restore()
    } else {
      let w = k ? 20 : 13
      for (let l of [-1, 1]) {
        line(u + l * w, b - 8, u + l * w, b + 8, c, 2)
        line(u + l * w, b - 8, u + l * (w - 6), b - 8, c, 2)
      }
    }
    if (s.mode === 'squad' && a.j != null && m <= 1) {
      const ally = allied(s, p, a)
      rect(u - 11, b - 34, 22, 21, '#041929dd')
      txt(ally ? '+' : '◇', u, b - 23, 21, c, 'center')
      if (label && b > 130) {
        g.font = '750 16px Arial'
        const width = g.measureText(label).width + 14
        rect(u - width / 2, b - 59, width, 23, '#041929db')
        txt(label, u, b - 47, 16, c, 'center')
      }
      return
    }
    if (label) txt(label, u, b - 27, 18, c, 'center')
  }
  if (s.time > 1) {
    for (let box of s.boxes)
      if (!box.cd && dist(box, p) < 475 && dir(p).dot(vec(box).sub(p).normalize()) > 0.86)
        marker(box, false, items[box.type])
  }
  if (s.mode === 'last' && range(p) > s.radius * 0.83)
    marker({ x: 0, y: Math.min(450, s.radius * 0.38), z: 0 }, true, 'CENTRO')
  if (!s.mode && !own && s.time > 1 && goal !== tracked) marker(goal, true, Math.round(d) + ' m')
  if (tracked) {
    marker(tracked, true, '')
    const y = inside ? 147 : 182
    rect(X - 222, y - 17, 444, 34, '#041b2cee')
    txt(
      'SEGUINDO  •  ' + tracked.name + '  •  ' + Math.round(dist(p, tracked)) + ' m',
      X,
      y,
      20,
      '#66ffad',
      'center',
    )
  }
  if (!look && !viewPitch && !viewYaw) {
    let best = 0.91,
      target = tracked
    if (!tracked)
      for (let a of s.planes)
        if (!a.dead && !a.out && a !== p && !allied(s, p, a) && dist(a, p) < 1040) {
          let dot = dir(p).dot(vec(a).sub(p).normalize())
          if (dot > best) {
            target = a
            best = dot
          }
        }
    if (target && !visualCloud(p, target, s.time, s.arena)) {
      let future = vec(target)
        .sub(p)
        .addScaledVector(groundVelocity(target), dist(target, p) / shotSpeed(p.speed))
        .applyQuaternion(rot(p).invert())
      if (!inside) future.sub(cam.position).applyQuaternion(cam.quaternion.clone().invert())
      let f = inside ? 994 : H / (2 * Math.tan((cam.fov * Math.PI) / 360))
      if (future.z < 0) {
        let u = X - (future.x * f) / future.z,
          v = Y + (future.y * f) / future.z
        ring(u, v, 8, '#f8ffbe', 2)
        ring(u, v, 2, '#f8ffbe')
      }
    }
  }
  for (let a of s.planes)
    if (
      !a.out &&
      !a.dead &&
      a !== tracked &&
      a.i !== me &&
      a.i !== s.king &&
      dist(a, p) < (s.mode === 'squad' ? 8000 : 1800)
    )
      marker(a, false, dist(a, p) < 700 ? a.name : '')
  let alert = s.shots.some((a) => a.target === me)
    ? '⚠ MÍSSIL'
    : p.hot
      ? 'RESFRIANDO'
      : s.mode === 'last' && range(p) > s.radius
        ? 'FORA DO DOMO • VOLTE AO CENTRO'
        : s.mode === 'last' && ((s.left > 180 && s.left <= 190) || (s.left > 60 && s.left <= 70))
          ? 'DOMO FECHA EM ' + Math.ceil(s.left - (s.left > 180 ? 180 : 60)) + ' s'
          : s.mode === 'last' && range(p) > s.radius * 0.88
            ? 'LIMITE DO DOMO'
            : vec(p).length() > 3510
              ? 'DOMO • RETORNE'
              : p.shield
                ? 'ESCUDO'
                : p.boost
                  ? 'IMPULSO'
                  : p.heal
                    ? 'REPARANDO'
                    : p.stall && !p.dead
                      ? 'ESTOL • ALIVIE E ACELERE'
                      : p.speed < 46 && p.age > 5
                        ? 'ACELERE'
                        : p.protect
                          ? 'PROTEÇÃO DE SAÍDA'
                          : ''
  if (alert) txt(alert, X, inside ? 106 : 145, 21, p.protect ? cyan : red, 'center')
  const row = inside ? 435 : pref.third ? H - 48 : 105
  const useKey = vr ? 'A' : mobile && !pad ? 'ITEM' : pad ? 'RB' : 'ESPAÇO'
  const equipment = p.item > 0 ? items[p.item].toUpperCase() : 'SEM ITEM'
  const missile = p.miss ? 'MÍSSIL ×1' : 'SEM MÍSSIL'
  for (const [x, key, value, loaded] of [
    [X - 143, useKey, equipment, p.item > 0],
    [X + 143, missileKey(), missile, !!p.miss],
  ]) {
    if (visor) {
      if (loaded) {
        g.save()
        const text = key + '  •  ' + value
        g.font = '800 18px Arial'
        const width = g.measureText(text).width + 26
        rect(x - width / 2, row - 16, width, 32, '#03172948')
        glassLabel(text, x, row, 18, x < X ? cyan : gold)
        g.restore()
      }
      continue
    }
    const color = loaded ? (x < X ? cyan : gold) : muted
    rect(x - 139, row - 22, 278, 44, '#031729ec')
    rect(x - 139, row - 22, 4, 44, color)
    txt(key + '  •  ' + value, x, row, inside ? 20 : 17, color, 'center')
  }
  if (!inside) {
    if (pref.third) {
      rect(19, 21, 272, 103, '#061929dc')
      txt(Math.round(p.speed * 3.6) + ' km/h', 35, 49, 26)
      txt(Math.round(p.hp) + ' HP', 275, 49, 21, cyan, 'right')
      txt('ALT ' + Math.round(p.y) + ' m', 35, 85, 19, muted)
      txt('POT ' + Math.round(gas * 100) + '%', 275, 85, 19, white, 'right')
      rect(35, 105, p.heat * 241, 6, gold)
    }
  }
  const fuel = clamp(p.nitro ?? 1, 0, 1),
    tint = p.turbo ? gold : cyan
  const bx = inside ? X - 120 : 30,
    by = inside ? 486 : pref.third ? 150 : 54
  if (visor) {
    // The physical instrument already displays the reservoir at all times.
    if (p.turbo || p.exhausted || fuel < 0.999) {
      g.save()
      rect(X - 80, by - 3, 160, 6, '#04152680')
      rect(X - 80, by - 3, 160 * fuel, 6, tint)
      if (p.exhausted) glassLabel('SOLTE', X, by - 17, 16, gold)
      g.restore()
    }
  } else {
    rect(bx - 10, by - 18, 234, 36, '#051b30dd')
    txt(p.turbo ? 'TURBO' : p.exhausted ? 'SOLTE' : 'NITRO', bx, by, 17, tint)
    rect(bx + 72, by - 4, 143, 8, '#375267')
    rect(bx + 72, by - 4, 143 * fuel, 8, tint)
  }
  if (s.mode === 'squad' && (s.time < 1 || p.age < 2.5)) {
    const team = s.teams[me]
    if (visor) {
      g.save()
      g.globalAlpha = clamp((2.5 - p.age) * 1.6, 0, 1)
      glassLabel('VOCÊ É DO TIME ' + teamNames[team].toUpperCase(), X, Y - 144, 23, teamInk[team])
      g.restore()
    } else {
      rect(X - 194, Y - 168, 388, 48, teamInk[team])
      txt('VOCÊ É DO TIME ' + teamNames[team].toUpperCase(), X, Y - 144, 23, ink, 'center')
    }
  }
  if (s.time < 1) {
    txt(s.time < 0 ? Math.ceil(-s.time) : 'VÁ', X, Y - 90, 62, gold, 'center')
  }
  if (vr && s.time < 0)
    txt('Grip para pegar • X ativa o turbo • Y abre o menu', X, Y + 75, 19, white, 'center')
  if (!tracked && s.training && s.time < 15 && s.time > 1)
    txt(
      s.time < 4
        ? 'TREINO  •  ACELERE E PUXE PARA SUBIR'
        : s.time < 9
          ? 'ATRAVESSE O ALVO DOURADO'
          : vr
            ? 'B PERSEGUE  •  SEGURE ' + missileKey() + ' ATÉ TRAVAR E SOLTE'
            : 'SIGA OS RIVAIS E DISPARE',
      X,
      180,
      19,
      white,
      'center',
    )
  if (!inside) g.shadowBlur = 0
}
function overlay() {
  buttons = []
  if (mobile && !pad) {
    let t = Object.values(touch).find((v) => v.k === 'joy'),
      x = t?.a || 225,
      y = t?.b || 549
    ring(x, y, 84, '#eaffff88', 4)
    ring(
      x + (t ? clamp((t.x - x) / 82) * 82 : 0),
      y + (t ? clamp((t.y - y) / 82) * 82 : 0),
      31,
      '#b5efffab',
      12,
    )
    rect(37, 312, 34, 250, '#041323a1')
    rect(42, 562 - 250 * gas, 24, gas * 250, cyan)
    txt('POT', 54, 288, 17, white, 'center')
    if (s.trial) txt('‹   LEME   ›', W - 137, 533, 21, white, 'center')
    for (let [n, x, y, r] of [
      [pilotAssist.id >= 0 ? 'SOLTAR' : 'SEGUIR', W - 236, 290, 48],
      ['TURBO', W - 96, 290, 50],
      ['FOGO', W - 95, 568, 72],
      ['MÍSSIL', W - 240, 562, 57],
      ['ITEM', W - 94, 415, 52],
      ['TROCAR', W - 236, 415, 47],
    ]) {
      if (s.trial && n !== 'TURBO') continue
      let down = Object.values(touch).some(
        (t) => t.k === { TURBO: 'turbo', FOGO: 'fire', ITEM: 'use', MÍSSIL: 'aim', TROCAR: 'swap' }[n],
      )
      if (n === 'SOLTAR') down = true
      g.fillStyle = down ? '#ffce4dc0' : '#051a2eb5'
      g.beginPath()
      g.arc(x, y, r, 0, tau)
      g.fill()
      ring(x, y, r, down ? gold : '#e1faffbb', 3)
      txt(n, x, y, 18, down ? ink : white, 'center')
    }
  }
  btn('II', W - 81, 18, 61, 48, pause, false, true)
  btn('CAM', W - 151, 18, 59, 48, toggle, false, true)
}
const rt = new T.WebGLRenderTarget(960, 540),
  monitor = mesh(
    rig,
    new T.PlaneGeometry(2.34, 1.316),
    new T.MeshBasicMaterial({ map: rt.texture }),
    0,
    0,
    -1.66,
  ),
  replayCam = new T.PerspectiveCamera(58, 16 / 9, 0.2, 15000)
monitor.visible = false
let alarm = 0
function history(p) {
  if (s.shots.some((a) => a.target === me) && tm > alarm) {
    fx(1220, 870, 0.18, 0.29, 'square')
    alarm = tm + 0.43
  }
  if (p.y < ground(p.x, p.z, s?.arena) + 65 && p.pitch < -0.1 && tm > alarm) {
    fx(660, 340, 0.26, 0.22)
    alarm = tm + 0.47
  }

  if (!s.mode && (s.time >= lastSample + 0.048 || p.dead) && !replay) {
    lastSample = s.time
    trail.push({ t: s.time, planes: s.planes.map((a) => ({ ...a })), shots: s.shots.map((a) => ({ ...a })) })
    if (trail.length > 75) trail.shift()
  }
  if (p.dead && !replay && !s.events.some((e) => e.t === 'death' && e.i === me && e.id > lastSeq)) {
    beginReplay({ ...vec(p), i: me, k: -1, extra: 'Impacto' })
  }
  for (let e of s.events)
    if (e.id > lastSeq) {
      lastSeq = e.id
      let local = e.i === me
      if (e.t === 'death') {
        if (local) {
          if (p.dead && !replay) beginReplay(e)
        } else {
          explode(e)
          if (dist(p, e) < 900) fx(740, 51, 1.4, 0.65, 'noise')
        }
        if (e.k === me) show('Abate  •  ' + s.planes[e.i].name)
      }
      if (e.t === 'hit') {
        // The camera sits at the hit point in the cockpit. Keep sparks outside it.
        if (!local || (!vr && pref.third)) {
          explode(e, 0.19)
          drawShots.impact(e, tm)
        }
        if (local) {
          fx(95, 25, 0.3, 0.24, 'square')
          hot = tm + 0.13
        } else if (e.k === me) fx(1250, 1850, 0.04, 0.12)
      }
      if (e.t === 'crown') {
        show(local ? 'Coroa capturada' : s.planes[e.i].name + ' pegou a coroa')
        fx(370, 1100, 0.6, 0.26)
      }
      if ((e.t === 'use' || e.t === 'item') && local) {
        show(
          e.t === 'use'
            ? items[e.k] + ' ativado'
            : e.k === 0
              ? 'Míssil • segure ' + missileKey() + ' e solte'
              : items[e.k] + ' equipado',
        )
        fx(470, 1450, 0.33, 0.2)
      }
      if (e.t === 'missile' && local) show('Míssil lançado')
      if (e.t === 'missile' && e.k === me) fx(1480, 430, 0.71, 0.48, 'square')
    }
  if (!p.dead && replay) {
    if (replay.watch) {
      buttons = []
      focus = -1
      keys = {}
      mouse = { x: 0, y: 0 }
      touch = {}
    }
    replay = null
    flashes = []
    blastT = 9
    gas = pref.gasAuto ? 0.84 : 0
    viewPitch = viewYaw = 0
    release()
  }
}
function beginReplay(e) {
  if (s.mode) {
    replay = { watch: true, start: tm, id: -1 }
    focus = -1
    document.exitPointerLock?.()
  } else replay = { start: tm, e, frames: trail.slice(), boom: false, skip: pref.noReplay }
  trail = []
  flashes = []
  blastT = 9
  release()
  viewPitch = viewYaw = 0
  fx(440, 30, 0.65, 0.93, 'noise')
}
function external(v, range, fleet) {
  const target = vec(v),
    back = dir(v).negate(),
    side = new V(-back.z, 0, back.x)
  if (side.length() < 0.1) side.set(1, 0, 0)
  side.normalize()
  const up = new V(0, 1, 0)
  for (let d of [range, range * 0.6, 12]) {
    for (let k of [0.72, -0.72, 0, 1.6, -1.6, 3, -3]) {
      let pos = back
        .clone()
        .addScaledVector(side, k)
        .addScaledVector(up, 0.34)
        .normalize()
        .multiplyScalar(d)
        .add(target)
      pos.y = Math.max(ground(pos.x, pos.z, s.arena) + 5, pos.y)
      if (!solid(pos, fleet, s.arena) && clear(pos, target, fleet, s.arena)) return pos
    }
  }
  return target.addScaledVector(up, range)
}
function switchView(delta) {
  if (!replay?.watch) return
  const targets = watching(s, me)
  if (!targets.length) return
  const idx = targets.findIndex((q) => q.i === replay.id)
  replay.id = targets[idx < 0 ? 0 : (idx + delta + targets.length) % targets.length].i
}
function liveCamera(fleet) {
  switchView(0)
  const target = s.planes[replay.id]
  if (!target) return s
  const offset = dir(target).multiplyScalar(-24)
  offset.y += 7
  const eye = vec(target).add(offset)
  if (!clear(eye, target, fleet, s.arena) || solid(eye, fleet, s.arena)) eye.copy(external(target, 24, fleet))
  replayCam.position.copy(eye)
  replayCam.lookAt(vec(target).addScaledVector(dir(target), 12))
  return s
}
function watchHUD(p) {
  buttons = []
  const target = s.planes[replay.id],
    squad = s.mode === 'squad'
  const color = squad ? teamInk[s.teams[me]] : gold
  rect(X - 281, 23, 562, 65, '#031728eb')
  rect(X - 281, 23, 4, 65, color)
  txt(
    squad
      ? 'SEU TIME • ' +
          teamNames[s.teams[me]].toUpperCase() +
          '   /   ' +
          s.points[s.teams[me]] +
          ' × ' +
          s.points[1 - s.teams[me]]
      : s.planes.filter(alive).length + ' NO AR',
    X - 265,
    55,
    16,
    color,
  )
  txt(squad ? 'RETORNO EM ' + Math.ceil(p.dead) + ' s' : 'ELIMINADO', X + 66, 55, 19, white, 'center')
  txt(fmt(s.left), X + 255, 55, 23, white, 'right')
  rect(X - 155, 585, 310, 68, '#031728ed')
  txt(target?.name ?? 'Aguardando', X, 607, 22, color, 'center')
  txt(target ? jets[target.j] + '   /   ' + Math.ceil(target.hp) + ' HP' : '', X, 634, 16, white, 'center')
  if (watching(s, me).length > 1) {
    btn('‹  Anterior', X - 294, 585, 136, 68, () => switchView(-1), false, true)
    btn('Próximo  ›', X + 158, 585, 136, 68, () => switchView(1), false, true)
    txt(
      vr ? 'X   /   A' : pad ? 'LB   /   RB' : mobile ? 'Toque para trocar' : '←   /   →',
      X,
      679,
      17,
      white,
      'center',
    )
  }
  btn('II', W - 74, 20, 54, 52, pause, false, true)
}
function playback() {
  let { frames, e, start } = replay,
    elapsed = Math.max(tm - start, 5 - player().dead),
    last = frames.length - 1
  if (last < 0) return s
  // Follow the recorded clock, slowing down before impact.
  const end = frames[last].t,
    stamp = Math.max(frames[0].t, end - Math.max(0, 2.65 - elapsed) ** 1.65 * 0.52)
  let i = last
  while (i > 0 && frames[i - 1].t >= stamp) i--
  let a = frames[Math.max(i - 1, 0)],
    b = frames[i],
    u = clamp((stamp - a.t) / (b.t - a.t || 1), 0, 1)
  let planes = a.planes.map((p, j) => {
      let v = { ...p, ...vec(p).lerp(b.planes[j], u) }
      orient(v, rot(p).slerp(rot(b.planes[j]), u))
      return v
    }),
    v = planes[me]
  const fleet = s.patrol ? fleetAt(stamp) : ships
  v.dead = elapsed < 2.65 ? 0 : 5
  if (v.dead && !replay.boom) {
    explode(vec(e).lerp(external(v, 34, fleet), 0.17))
    replay.boom = true
    fx(780, 44, 1.4, 0.84, 'noise')
  }
  let pos = external(v, 29 + clamp((elapsed - 2.1) * 1.2, 0, 1) * 26, fleet)
  replayCam.position.copy(pos)
  replayCam.lookAt(vec(v).add(new V(0, v.dead ? Math.min(7, (elapsed - 2.65) * 5) : 0, 0)))
  return { ...a, planes, fleet, time: stamp }
}
function renderActors(data, t, hide, cmd, flightTime, eye) {
  for (let p of data.planes) {
    let a = actors[p.i]
    equip(p.i, p.j)
    a.root.position.copy(p)
    a.root.quaternion.copy(rot(p))
    a.root.visible = !(p.dead || p.out || (hide && p.i === me))
    const far = p.i !== me && eye.distanceToSquared(a.root.position) > (a.far.visible ? 345 ** 2 : 390 ** 2)
    a.far.visible = far
    a.hull.visible = a.fire.visible = !far
    if (!far && !p.dead && !p.out) {
      const local = p.i === me
      const controls = a.controls(a.root.quaternion, p.speed, flightTime, local ? cmd : null)
      pose(a.hull.children[0], controls)
      if (local && hide) pose(wing[p.j], controls)
    }
    a.shield.visible = p.shield > 0 || p.protect
    let burning = !!(p.boost || p.turbo)
    a.mist.visible = burning && p.speed > 281 && p.speed < 360
    if (!far && a.root.visible)
      for (let engine of a.fire.children) engine.userData.thrust(tm + p.i, p.speed, burning)
    for (let k = 0; k < 2; k++) {
      let { arr, line } = ribbons[p.i * 2 + k],
        v = new V(...airframes[p.j].tip)
          .multiply(new V(k ? 1 : -1, 1, 1))
          .applyQuaternion(a.root.quaternion)
          .add(p)
      if (Math.abs(arr[0] - v.x) + Math.abs(arr[2] - v.z) > 80 || !line.visible)
        for (let i = 0; i < 30; i++) v.toArray(arr, i * 3)
      arr.copyWithin(3, 0, 87)
      v.toArray(arr)
      line.geometry.attributes.position.needsUpdate = true
      line.visible = a.root.visible && p.speed > 115 && (Math.abs(p.bank) > 0.24 || burning)
    }
  }
}
function frame() {
  const delta = Math.min(0.12, clock.getDelta())
  if (clips.open && (!screening || clips.waiting)) return
  const dt = clips.time != null ? 1 / 30 : delta
  tm += dt
  const film = screening
  const c = film ? film.cmd : input(dt)
  if (film) {
    const now = performance.now()
    film.start ??= now
    const t = clips.time ?? (now - film.start) / 1000
    const gate = film.seek(t)
    gas = c.gas
    if (gate && clips.time == null) fx(680, s.trial.bonus === 150 ? 1450 : 950, 0.16, 0.17)
    if (t >= s.trial.time && !film.ended) {
      film.ended = true
      if (s.trial.done === 'Impacto') {
        explode(vec(player()))
        if (clips.time == null) fx(780, 44, 1.4, 0.84, 'noise')
      } else if (clips.time == null) fx(s.trial.stars ? 650 : 380, s.trial.stars ? 1400 : 115, 0.5, 0.26)
    }
  }
  command = c
  let p = player(),
    playing = fly(),
    isMenu = !playing && !on('calibrate')
  if (playing && fly()) {
    if (!ws) {
      acc += dt
      while (acc >= 1 / 60) {
        if (s.trial) {
          const i = s.trial.index
          raceStep(s, c)
          recording.sample(s)
          const pose = vr ? R.xr.getFrame()?.getViewerPose(R.xr.getReferenceSpace())?.transform : null
          tape.capture(s, c, pose, origin, viewYaw, viewPitch)
          if (s.trial.index !== i) {
            tape.splits.push({ time: s.trial.split, bonus: s.trial.bonus })
            if (opponent) s.trial.delta = s.trial.split - opponent.splits[i]
            fx(680, s.trial.bonus === 150 ? 1450 : 950, 0.16, 0.17)
            if (vr) for (const h of hands) pulse(h)
          }
        } else step(s, [c])
        acc -= 1 / 60
      }
    } else {
      const now = performance.now() / 1000
      if (tm >= nextSend && ws.readyState === 1 && ws.bufferedAmount < 4096) {
        send({ c, stamp: now })
        link.record(c, now)
        nextSend = tm + 0.03
      }
      link.frame(s, c, now, dt)
    }
    if (!p.dead && p.lock >= 1 && !readyTone) {
      fx(920, 1530, 0.13, 0.2)
      if (vr) for (const h of hands) if (h.src?.handedness === (pref.left ? 'right' : 'left')) pulse(h)
    }
    readyTone = p.lock >= 1
    history(p)
    if (s.trial?.done) {
      finishRace(s.trial)
      replay = null
      isMenu = true
      playing = false
    } else if (s.win >= 0) {
      nav('score')
      replay = null
      isMenu = true
      playing = false
    }
  }
  let active = s && (film || playing || on('pause') || on('calibrate') || on('options') || on('controls')),
    cal = on('calibrate'),
    rep = active && replay && !replay.skip,
    inside = cal || (active && (film ? !film.third : vr || !pref.third) && !rep)
  const shipTime = active ? (ws && playing ? (link.time ?? s.time) : s.time) : tm
  const arena = active
    ? arenaId(s.arena)
    : on('arenas')
      ? previewArena
      : on('room')
        ? arenaId(room.arena)
        : on('trials') || on('finish')
          ? raceArena
          : pref.arena
  const traffic = arena ? [] : active && !s.patrol ? ships : fleetAt(shipTime)
  let here = active ? p : { ...pilot(0, pref.j, 'Teste'), gas: 0 }
  showcase.visible = !active && !cal && !on('arenas')
  cabin.visible = !!inside
  const display = on('jets')
  if (showcase.visible) checkSurfaces(showcase.children[0], tm, display)
  // The local shutter reopens on respawn. Other pilots retain an unobstructed runway.
  const opening =
    display || (!active && cal)
      ? 0
      : active && (!rep || vr)
        ? shutterOpening(shipTime, film ? 0 : here.dead)
        : 1
  camRig.position.set(0, 0, 0)
  camRig.rotation.set(0, 0, 0)
  if (!vr) {
    cam.position.set(0, 0, 0)
    cam.rotation.set(0, 0, 0)
  }
  let occluded = false
  studioLight.intensity = showcase.visible ? 440 : 0
  if (display && vr) {
    if (studioLight.parent !== scene) scene.add(studioLight)
    studioLight.position.set(1.2, 131.55, 3209)
  } else if (studioLight.parent !== rig) {
    rig.add(studioLight)
    studioLight.position.set(1.2, 6, -4)
  }
  if (display) {
    rig.position.copy(exploring ? walk.position : new V(0, 125.55, 3214))
    rig.rotation.set(vr ? 0 : -0.12, exploring ? walk.yaw : 0, 0)
    showcase.position.set(vr ? 3.4 : 4.45, pref.j === 4 ? 123.79 : 123.45, 3200)
    showcase.scale.setScalar([1, 0.874, 0.875, 0.91, 0.846][pref.j])
    showcase.rotation.set(
      vr ? 0 : -0.06,
      2.21 + preview + (vr ? 0 : 0.11 * Math.sin(tm * 0.33)),
      vr ? 0 : 0.035,
      'YXZ',
    )
  } else if (on('arenas')) {
    rig.position.set(50, 990, 3100)
    rig.rotation.set(vr ? 0 : -0.23, 0, 0)
  } else if (showcase.visible) {
    rig.position.set(0, arena ? 1180 : 790, 1400)
    rig.rotation.set(vr ? 0 : -0.165, 0, 0)
    showcase.position
      .copy(rig.position)
      .add(new V(vr ? 3.45 : 4.38, vr ? 0 : 0.39, vr ? -16 : -13.78).applyQuaternion(rig.quaternion))
    showcase.scale.setScalar([1, 0.874, 0.875, 0.91, 0.846][pref.j])
    showcase.rotation.set(-0.47, 2.21 + preview + 0.11 * Math.sin(tm * 0.33), 0.39, 'YXZ')
  } else {
    let v = (rep && vr) || replay?.skip ? { ...here, ...spawn(me), q: null, pitch: 0, bank: 0 } : here
    rig.position.copy(v)
    rig.quaternion.copy(rot(v))
    if (!inside && !vr && !rep) {
      cam.position.set(0, 4.9, 18)
      const view = cam.position.clone().applyQuaternion(rig.quaternion)
      for (let t = 0.1; t <= 1.01; t += 0.1) {
        if (solid(vec(here).addScaledVector(view, t), traffic, s.arena)) {
          cam.position.multiplyScalar(Math.max(0.04, t - 0.12))
          if (t < 0.55) occluded = true
          break
        }
      }
      cam.rotation.x = -0.147
    }
    if (film && inside) {
      cam.position.copy(film.position)
      cam.quaternion.copy(film.rotation)
    } else if (!vr && (look || viewYaw || viewPitch)) {
      camRig.rotation.set(viewPitch, viewYaw, 0, 'YXZ')
    }
  }
  if (inside) {
    seat()
    stick.rotation.set((c.pitch || 0) * 0.46, 0, -(c.roll || 0) * 0.46)
    throttle.position.z += 0.117 - gas * 0.234
    if (!vr || !playing || tm >= nextDash) {
      drawDash(here)
      nextDash = tm + 1 / 36
    }
    glass.m.visible = !!((vr && playing && !replay) || (film && !film.ended) || cal)
    g = glass.x
    if (glass.m.visible) g.clearRect(0, 0, 960, 600)
    if ((vr && playing && !replay) || (film && !film.ended)) {
      W = 960
      H = 600
      X = 480
      Y = 300
      combat(p, true)
    } else if (cal) {
      ring(480, 300, 18, cyan)
      txt('POSIÇÃO NEUTRA', 480, 244, 18, cyan, 'center')
    }
    if (glass.m.visible) glass.tex.needsUpdate = true
  }
  let showWorld = !!active && !replay?.skip
  const data = showWorld ? (rep ? (replay.watch ? liveCamera(traffic) : playback()) : s) : null
  if (showWorld) {
    renderActors(
      data,
      tm,
      inside || occluded || (film?.ended && s.trial.done === 'Impacto'),
      rep ? null : c,
      rep ? data.time : shipTime,
      rep ? replayCam.position : rig.position,
    )
    if (rep && !vr) {
      rig.position.copy(replayCam.position)
      rig.quaternion.copy(replayCam.quaternion)
    }
  } else {
    for (let a of actors) a.root.visible = false
    for (let a of ribbons) a.line.visible = false
  }
  drawRings(showWorld && s.trial, tm)
  drawGhost(showWorld && s.trial && !rep && !p.dead ? opponent : null, shipTime, p, model)
  emblem.visible = !!showWorld && !s.trial && !s.mode && !rep && (s.king !== me || !inside)
  beam.visible = !!showWorld && !s.trial && !s.mode && !rep && s.king < 0
  if (emblem.visible) {
    let q = s.planes[s.king] || s.crown
    emblem.position.copy(q)
    emblem.position.y += s.king >= 0 ? 21 : Math.sin(tm * 2) * 4
    emblem.scale.setScalar(s.king >= 0 ? 0.46 : 1)
    emblem.rotation.y = tm
    beam.position.copy(q)
    beam.position.y += 325
  }
  supply.forEach((a, i) => {
    a.visible = !!showWorld && !s.trial && !s.boxes[i].cd
    if (a.visible) {
      a.position.copy(s.boxes[i])
      a.rotation.y = tm
      a.position.y += Math.sin(tm * 2 + i) * 3
    }
  })
  poseHands(dt, inside && !rep)
  if (inside) shades[pref.j](hands, cabin.position)
  if (vr) {
    const docked = on('jets') || on('home') || cal
    ui.m.rotation.y = docked ? 0.51 : 0
    ui.m.position.set(0, 0, -1.64)
    if (docked) ui.m.position.set(-0.92, -0.07, -1.64).add(new V(0.76, 0, 0).applyQuaternion(ui.m.quaternion))
  }
  drawShells(showWorld ? s : null, me, rep ? replayCam.position : rig.position, visualCloud)
  const eye = rep ? replayCam.position : cam.getWorldPosition(new V())
  const close = service(eye, data?.planes, me, here.j, active ? shipTime : tm, opening, display, showcase)
  if (!showcase.visible) studioLight.intensity = close * 188
  const fleet = rep ? data.fleet || traffic : traffic
  const seaTime = rep ? data.time : shipTime
  sky(tm, rig.position, data ? data.planes : null, fleet, seaTime, arena, data?.radius)
  drawShots(data, eye, tm, inside, me)
  effects(dt, rep ? replayCam.position : rig.position)
  audio(
    playing || (film && clips.time == null && !film.ended) ? p : null,
    s,
    c,
    pref.volume,
    pref.effects,
    pref.engines,
  )
  monitor.visible = false
  ui.m.visible = false
  if (
    rep &&
    vr &&
    (!replay.watch || !replay.nextFeed || tm >= replay.nextFeed || replay.lastId !== replay.id)
  ) {
    replay.nextFeed = tm + 1 / 30
    replay.lastId = replay.id
    const previousTarget = R.getRenderTarget()
    try {
      R.xr.enabled = false
      sky(tm, replayCam.position, undefined, fleet, seaTime, arena, data?.radius)
      R.setRenderTarget(rt)
      R.render(scene, replayCam)
    } finally {
      R.setRenderTarget(previousTarget)
      R.xr.enabled = true
      sky(tm, rig.position, undefined, fleet, seaTime, arena, data?.radius)
    }
  }
  monitor.visible = !!(rep && vr)
  g = vr ? ui.x : ctx
  W = vr ? 1280 : canvas.width
  H = 720
  X = W / 2
  Y = 360
  g.setTransform(1, 0, 0, 1, 0, 0)
  g.clearRect(0, 0, W, H)
  if (!vr && !playing && W < 1220) {
    g.scale(W / 1220, W / 1220)
    W = 1220
    X = 610
  }
  if (film) {
    if (!inside && !film.ended) raceHUD(p, false)
    if (film.ended) {
      rect(X - 317, Y - 77, 634, 154, '#041928ed')
      rect(X - 317, Y - 77, 634, 4, gold)
      txt(s.trial.done.toUpperCase(), X, Y - 38, 24, gold, 'center')
      txt(clockText(s.trial.time) + '    /    ' + s.trial.points + ' PTS', X, Y + 4, 32, white, 'center')
      txt(s.trial.course.name + '    •    ' + jets[p.j], X, Y + 48, 21, cyan, 'center')
    }
    rect(24, 22, 216, 40, '#041928df')
    txt('COROA DO CÉU', 132, 42, 21, gold, 'center', 'italic 900')
  } else if (cal) calibrate()
  else if (!playing) menu()
  else if (replay?.watch) watchHUD(p)
  else if (replay) {
    buttons = []
    rect(X - 302, 35, 604, 71, '#081828ee')
    txt(
      'REPLAY     /     ' + (s.planes[replay.e.k]?.name || 'Terreno') + '    •    ' + replay.e.extra,
      X,
      71,
      23,
      gold,
      'center',
    )
    btn(
      replay.skip ? 'Preparando…' : 'Pular replay',
      X - 151,
      601,
      302,
      55,
      () => {
        if (replay && tm - replay.start > 0.48) replay.skip = true
      },
      false,
      true,
    )
    txt((s.trial ? 'Resultado em ' : 'Decolagem em ') + Math.ceil(p.dead) + ' s', X, 684, 21, white, 'center')
  } else if (!vr) {
    combat(p, false)
    overlay()
    if (hot > tm) {
      g.strokeStyle = '#ff492d99'
      g.lineWidth = 24
      g.strokeRect(0, 0, W, H)
    }
  } else buttons = []
  if (!film && tm < until && !replay && !on('controls')) {
    rect(X - 230, 509, 460, 45, '#081b2dfa')
    txt(note, X, 532, 21, gold, 'center')
  }
  if (vr) {
    ui.m.visible = !exploring && (!playing || !!replay || tm < until)
    if (ui.m.visible) ui.tex.needsUpdate = true
  }
  drawView(!film && !vr && pref.cinema, pref.ultra, !inside, !active && !inside)
  if (film) clips.frame(R.domElement, canvas, film.elapsed, film.duration)
  if (vr || !pref.motion || !playing || replay || p.dead) surge = 0
  else {
    surge += ((p.turbo || p.boost ? 1 : 0) - surge) * (1 - Math.exp(-dt * 9))
    speedBlur(surge, inside)
  }
}
boot().catch((e) => {
  $('msg').textContent = e.message
  console.error(e)
})
