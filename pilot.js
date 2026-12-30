import * as T from 'three'
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js'
import { swatch } from './finishes.js'

const Z = new T.Vector3(0, 0, 1)
const rad = Math.PI / 180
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
  const curl = [0, 0, 0, 0, 0]
  const d = new T.Vector3(),
    elbow = new T.Vector3()
  const strap = model.getObjectByName('Gauntlet').children.find((o) => o.material.name === 'Rescue')
  strap.material = strap.material.clone()
  return function animate(sign, trigger, squeeze, touch, held, power, near, dt) {
    root.scale.x = sign
    const k = 1 - Math.exp(-dt * 27)
    for (let i = 0; i < 4; i++) {
      const target =
        i === 0
          ? held
            ? power
              ? 0.88 + 0.12 * trigger
              : 0.78 + 0.22 * trigger
            : 0.035 + 0.965 * trigger
          : held
            ? 1
            : 0.18 + i * 0.055 + (0.82 - i * 0.055) * squeeze
      curl[i] += (target - curl[i]) * k
      const f = finger[i],
        a = curl[i]
      f[0].rotation.set((1.4 - i) * 0.045 * (1 - a), 0, rad * a * (i === 0 ? 31 : 39))
      f[1].rotation.z = rad * a * (i === 0 ? 44 : 48)
      f[2].rotation.z = rad * a * (i === 3 ? 40 : 44)
    }
    curl[4] +=
      ((held ? (power ? 0.55 + 0.25 * touch : 0.88 + 0.12 * touch) : touch * 0.66 + squeeze * 0.34) -
        curl[4]) *
      k
    thumb[0].rotation.z = rad * (-38 + 38 * curl[4])
    thumb[0].rotation.x = rad * (held ? -16 : -42) * (1 - curl[4])
    thumb[1].rotation.x = rad * (-9 + 8 * curl[4])
    thumb[2].rotation.z = rad * (-17 + 14 * curl[4])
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
