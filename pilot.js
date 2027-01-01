import * as T from 'three'
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js'
import { swatch } from './finishes.js'

const Z = new T.Vector3(0, 0, 1)
// One solver per hand. Angles in degrees, offsets in metres relative to the grip pivot.
export function makeGrasp(model, fingers, thumb, wrist, race) {
  const palm = model.getObjectByName('Palm')
  const px = palm.position.x, wx = wrist.x, pz = palm.position.z, wz = wrist.z
  const open = [[4,7,4],[10,16,7],[13,21,10],[17,24,12]]
  const fist = [[69,86,48],[71,88,52],[74,89,54],[77,90,56]]
  const stick = [[24,46,36],[58,37,32],[48,36,31],[34,27,25]]
  const throttle = [[43,35,28],[48,34,30],[44,35,29],[36,30,24]]
  const rim = [[60,47,34],[66,52,42],[60,50,38],[48,44,33]]
  const brake = [[57,39,30],[59,37,33],[46,36,31],[31,32,26]]
  const rad = Math.PI / 180
  const mix = (a,b,t) => a+(b-a)*t
  const state = new Float64Array(21)
  const aim = (idx,target,rate,dt) => {
    const prev = state[idx]
    return state[idx] = mix(prev,target,1-Math.exp(-rate*dt))
  }
  let first = true
  return function grasp(trigger, squeeze, touch, held, secondary, near, dt) {
    dt = first ? 1 : Math.max(0,dt)
    first = false
    const pose = race ? (secondary ? brake : rim) : (secondary ? throttle : stick)
    const dx = aim(19,held ? (race ? (secondary ? -.002 : -.011) : (secondary ? .005 : 0)) : 0,31,dt)
    const dz = aim(20,held && race && !secondary ? .004 : 0,31,dt)
    palm.position.x=px+dx
    palm.position.z=pz+dz
    wrist.x=wx+(race?dx:0)
    wrist.z=wz+dz
    for(let i=0;i<4;i++) {
      const input = i===0 ? trigger : squeeze
      const finger = fingers[i]
      const splay = aim(12+i,held ? 0 : (1.45-i)*4.4*(1-input)*(near ? .45 : 1),24,dt)
      for(let j=0;j<3;j++) {
        const free = mix(open[i][j]*(near ? .63 : 1),fist[i][j],Math.pow(input, .82+j*.27))
        const press = i===0 ? trigger*(race||secondary ? 1 : (j===0?7:5)) : squeeze*.8
        const target = held ? pose[i][j]+press : free
        const idx=3*i+j
        const closing = target>state[idx]
        const rate = (i===0 ? 40 : 26+2*i) * (closing ? 1-j*.18 : .74+j*.18)
        const flex = aim(idx,target,rate,dt)
        finger[j].rotation.set(j===0?splay*rad:0,0,flex*rad)
      }
    }
    // Opposition at the base, then flexion at MCP and IP. Release tip first.
    const opp = held ? (race ? (secondary ? .78 : .62) : (secondary ? .76 : .97)) : .52*squeeze+.26*touch
    const base = aim(16,opp,27,dt)
    const knuckle = aim(17,opp*.82+.18*touch,22,dt)
    const tip = aim(18,opp*.65+.35*touch,18,dt)
    thumb[0].rotation.set(rad*mix(-39,-1,base),0,rad*mix(-38,0,base))
    thumb[1].rotation.set(rad*mix(-10,0,knuckle),0,rad*mix(0,-11,knuckle))
    thumb[2].rotation.set(0,0,rad*mix(-8,-32,tip))
  }
}

// Grip supplies the physical palm position and roll. Swing its longitudinal
// axis onto the pointing ray without inheriting the ray's arbitrary twist.
const forward = new T.Vector3(0, 0, -1)
const u = new T.Vector3(), v = new T.Vector3(), swing = new T.Quaternion()
export function freePalm(hand, origin, grip, aim, sign) {
  u.copy(forward).applyQuaternion(grip.quaternion)
  v.copy(forward).applyQuaternion(aim.quaternion)
  swing.setFromUnitVectors(u, v)
  hand.quaternion.copy(origin.quaternion).multiply(swing).multiply(grip.quaternion)
  // The GLB pivot sits in the shaft. Centre the palm on the tracked grip.
  u.set(0.046 * sign, 0, 0.024).applyQuaternion(hand.quaternion)
  hand.position.copy(grip.position).applyQuaternion(origin.quaternion).add(origin.position).sub(u)
}

export function flightGlove(template, root, sleeve) {
  const model = clone(template)
  const jacket = model.getObjectByName('Jacket')
  const wrist = jacket.position.clone()
  jacket.removeFromParent()
  jacket.position.set(0, 0, 0)
  sleeve.add(jacket)
  root.add(model)
  for (const part of [model, jacket])
    part.traverse((o) => {
      if (!o.isMesh) return
      o.frustumCulled = false
      o.receiveShadow = o.castShadow = true
      const m = o.material
      if (m.normalMap) return
      const kind = {
        FlightHide: 'hide',
        GripRubber: 'hide',
        Webbing: 'weave',
        Nomex: 'weave',
        Knuckle: 'brushed',
        Latch: 'brushed',
      }[m.name]
      if (!kind) return
      Object.assign(m, swatch(kind))
      if (kind === 'weave') {
        const tile = m.name === 'Nomex' ? 6 : 2
        for (const key of ['map', 'normalMap']) {
          m[key] = m[key].clone()
          m[key].repeat.set(tile, tile * 0.36)
        }
      }
      m.normalScale.setScalar(kind === 'weave' ? 0.48 : kind === 'hide' ? 0.68 : 0.27)
      m.roughnessMap = m.map
      m.envMapIntensity = 0.74
    })
  const finger = Array.from({ length: 4 }, (_, i) =>
    [0, 1, 2].map((k) => model.getObjectByName('Digit' + i + '_' + k)),
  )
  const thumb = [0, 1, 2].map((k) => model.getObjectByName('Thumb' + k))
  const grasp = makeGrasp(model, finger, thumb, wrist, false)
  const d = new T.Vector3(),
    elbow = new T.Vector3()
  const strap = model.getObjectByName('Gauntlet').children.find((o) => o.material.name === 'Rescue')
  strap.material = strap.material.clone()
  return function animate(sign, trigger, squeeze, touch, held, power, near, dt) {
    root.scale.x = sign
    grasp(trigger, squeeze, touch, held, power, near, dt)
    strap.material.emissive.setHex(held ? 0x005438 : near ? 0x714008 : 0)
    sleeve.position.copy(wrist)
    sleeve.position.x *= sign
    sleeve.position.applyQuaternion(root.quaternion).add(root.position)
    elbow.set(sign * 0.295, -0.414, 0.128)
    d.subVectors(elbow, sleeve.position)
    const len = d.length()
    if (len < 0.015) d.copy(Z)
    sleeve.quaternion.setFromUnitVectors(Z, d.normalize())
    sleeve.scale.set(sign, 1, Math.max(0.2, Math.min(1.85, len / 0.268)))
  }
}
// Local occlusion on the lever follows the hand without a per-eye shadow pass.
export function leverShade(object, power) {
  const shade = { value: 0 }
  object.traverse((o) => {
    if (!o.isMesh) return
    const m = (o.material = o.material.clone())
    m.onBeforeCompile = (shader) => {
      shader.uniforms.palmContact = shade
      shader.vertexShader =
        'varying vec3 atGrip;\n' +
        shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n atGrip=position;')
      shader.fragmentShader =
        'uniform float palmContact; varying vec3 atGrip;\n' +
        shader.fragmentShader.replace(
          '#include <opaque_fragment>',
          `
        float gap=length((atGrip-vec3(0.,${power ? '.115' : '.202'},0.))*vec3(${power ? '1.,.6' : '.7,1.'},.7));
        outgoingLight*=1.-palmContact*.59*(1.-smoothstep(.034,.085,gap));
        #include <opaque_fragment>`,
        )
    }
    m.customProgramCacheKey = () => (power ? 'power-contact' : 'stick-contact')
  })
  return shade
}

// Soft overhead contact shadows in cabin coordinates. A capsule follows each
// forearm, so both eyes see the same penumbra even during rolls.
export function cabinShadows(root) {
  const ends = { value: Array.from({ length: 4 }, () => new T.Vector3(0, -10, 0)) }
  root.traverse((o) => {
    if (!o.isMesh || !o.material.isMeshStandardMaterial) return
    const m = (o.material = o.material.clone())
    m.onBeforeCompile = (shader) => {
      shader.uniforms.sleeves = ends
      shader.vertexShader =
        'varying vec3 cockpitPoint;\n' +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          '#include <begin_vertex>\n cockpitPoint=position;',
        )
      shader.fragmentShader =
        `
    varying vec3 cockpitPoint;
    uniform vec3 sleeves[4];
    float shadeBelow(vec3 a,vec3 b){
      vec2 axis=b.xz-a.xz;
      float u=clamp(dot(cockpitPoint.xz-a.xz,axis)/max(.0001,dot(axis,axis)),0.,1.);
      vec3 gap=mix(a,b,u)-cockpitPoint;
      float soft=.05+.29*max(0.,gap.y);
      float r=length(gap.xz+vec2(.14,.21)*gap.y);
      return (1.-smoothstep(.026,.047+soft,r))*smoothstep(-.04,.035,gap.y)*(1.-smoothstep(.14,.52,gap.y));
    }
    ` +
        shader.fragmentShader.replace(
          '#include <opaque_fragment>',
          `
     outgoingLight*=1.-.47*max(shadeBelow(sleeves[0],sleeves[1]),shadeBelow(sleeves[2],sleeves[3]));
     #include <opaque_fragment>`,
        )
    }
    m.customProgramCacheKey = () => 'cockpit-contact'
  })
  return (hands, offset) => {
    hands.forEach((h, i) => {
      const a = ends.value[i * 2],
        b = ends.value[i * 2 + 1]
      if (!h.glove.visible) {
        a.set(0, -10, 0)
        b.copy(a)
        return
      }
      a.set(0.04 * h.glove.scale.x, 0, 0)
        .applyQuaternion(h.glove.quaternion)
        .add(h.glove.position)
        .sub(offset)
      b.set(0, 0, 0.245 * h.arm.scale.z)
        .applyQuaternion(h.arm.quaternion)
        .add(h.arm.position)
        .sub(offset)
    })
  }
}
