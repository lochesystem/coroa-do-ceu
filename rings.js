import * as T from 'three'

// The halo and luminous core share an annular mesh, so the centre stays
// transparent at close range and no full-screen glow pass is needed in XR.
export function ringCourse(scene) {
  const geometry = new T.RingGeometry(0.72, 1.32, 128)
  const root = new T.Group()
  scene.add(root)
  const gates = Array.from({ length: 4 }, (_, i) => {
    const material = new T.ShaderMaterial({
      side: T.DoubleSide,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
      uniforms: {
        phase: { value: 0 },
        alpha: { value: 1 },
        tint: { value: new T.Color() },
        isTarget: { value: i === 0 ? 1 : 0 },
      },
      vertexShader: `varying vec2 v;
      void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 v;
      uniform float phase,alpha,isTarget;
      uniform vec3 tint;
      void main(){
       float radius=length(v);
       float angle=atan(v.y,v.x)/6.2831853;
       float d=abs(radius-1.035);
       float aa=max(fwidth(radius),.002);
       float glow=exp(-13.*d);
       float body=1.-smoothstep(.036,.036+aa,d);
       float core=1.-smoothstep(.009,.009+aa,d);
       float sector=fract(angle*12.+phase*.14);
       float arc=step(.18,sector)*(1.-smoothstep(.009,.009+aa,abs(radius-1.111)));
       float tick=1.-smoothstep(.018,.018+aa,abs(radius-1.078));
       float mark=step(.81,fract(angle*24.))*tick;
       float arrow=step(abs(fract(angle*4.+.5)-.5),.031)*(1.-smoothstep(.015,.015+aa,abs(radius-.88-abs(fract(angle*4.+.5)-.5)*2.7)));
       float light=max(max(core,mark),arrow*isTarget);
       vec3 color=mix(tint*.55,tint,glow+.15*arc)+vec3(light*.87);
       gl_FragColor=vec4(color,alpha*clamp(max(max(body,arc),light)+.86*glow,0.,1.));
       #include <colorspace_fragment>
      }`,
    })
    material.forceSinglePass = true
    const mesh = new T.Mesh(geometry, material)
    root.add(mesh)
    return mesh
  })
  const axis = new T.Vector3(0, 0, 1)
  const trail = new T.InstancedMesh(
    new T.OctahedronGeometry(5.5),
    new T.MeshBasicMaterial({ color: 0x9cffff, toneMapped: false }),
    15,
  )
  trail.frustumCulled = false
  root.add(trail)
  const matrix = new T.Matrix4(),
    point = new T.Vector3()
  return (race, tm) => {
    root.visible = !!race
    if (!race) return
    const { course, index } = race
    let count = 0
    gates.forEach((mesh, i) => {
      const gate = course.gates[index + i]
      mesh.visible = !!gate
      if (!gate) return
      mesh.position.copy(gate)
      mesh.quaternion.setFromUnitVectors(axis, gate.normal)
      mesh.scale.setScalar(gate.radius)
      const u = mesh.material.uniforms
      u.phase.value = tm
      u.alpha.value = [1, 0.78, 0.47, 0.26][i]
      u.tint.value.setHex(!i ? (index === course.gates.length - 1 ? 0x40ff99 : 0xff9b0b) : 0x16dfff)
      if (!i) return
      for (let k = 1; k < 6; k++) {
        point.lerpVectors(course.gates[index + i - 1], gate, k / 6)
        trail.setMatrixAt(count++, matrix.makeTranslation(point.x, point.y, point.z))
      }
    })
    trail.count = count
    trail.instanceMatrix.needsUpdate = true
  }
}
