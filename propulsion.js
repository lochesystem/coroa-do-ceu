import * as T from 'three'

const plume = new T.CylinderGeometry(0.12, 1, 1, 16, 56, true)
plume.translate(0, 0.5, 0).rotateX(Math.PI / 2)
export function nozzle(engine, bloom, j) {
  const radius = [0.57, 0.483, 0.54, 0.43, 0.69][j]
  const glow = new T.Sprite(
    new T.SpriteMaterial({ map: bloom, color: 0xff9940, blending: T.AdditiveBlending, depthWrite: false }),
  )
  glow.position.z = 0.22
  glow.scale.setScalar(radius * 8)
  const core = new T.Mesh(
    new T.SphereGeometry(radius * 0.24, 16, 8),
    new T.MeshBasicMaterial({ color: 0xfff9cd }),
  )
  core.scale.z = 0.55
  const jet = new T.Mesh(
    plume,
    new T.ShaderMaterial({
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      side: T.DoubleSide,
      uniforms: { tick: { value: 0 }, burn: { value: 0 } },
      vertexShader: `
  varying vec2 coord;
  uniform float tick;
  void main(){
    float z=position.z;
    vec3 pos=position;
    coord=vec2(z,uv.x);
    pos.xy*=.83+.17*cos(39.*z+.26*sin(tick*12.))+.068*sin(74.*z-tick*26.);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
  }`,
      fragmentShader: `
   varying vec2 coord;
   uniform float tick,burn;
   void main(){
    float z=coord.x;
    float pulse=.5+.5*cos(39.*z+.28*sin(tick*12.));
    float flame=.86+.14*sin(71.*z-tick*32.+coord.y*12.56637);
    vec3 c=mix(vec3(.17,.38,1.),vec3(.43,.23,1.),burn);
    c=mix(c,vec3(.64,.84,1.),pulse*pulse*.8);
    c=mix(c,vec3(1.,.65,.22),exp(-z*11.));
    gl_FragColor=vec4(c,(.15+.32*pulse+.13*burn)*(1.-smoothstep(.05,1.,z))*flame);
   }`,
    }),
  )
  jet.material.forceSinglePass = true
  jet.scale.set(radius, radius, 1)
  // Shader displaces vertices within the local cylinder plus a small rim.
  plume.boundingSphere ??= new T.Sphere(new T.Vector3(0,0,0.5),1.3)
  engine.add(jet, glow, core)
  engine.userData.thrust = (t, speed, burning) => {
    const power = Math.min(1, speed / 205)
    jet.material.uniforms.tick.value = t
    jet.material.uniforms.burn.value = burning ? 1 : 0
    jet.visible = speed > 10 || burning
    jet.scale.z = (burning ? 9.4 : 1.6 + 4.3 * power) * (0.98 + 0.025 * Math.sin(t * 42))
    glow.material.opacity = burning ? 0.74 : 0.11 + power * 0.17
    glow.scale.setScalar(radius * (burning ? 6.6 : 5))
  }
}

// Copy only while burning. HUD is a separate canvas, XR never enters this pass.
export function boostBlur(renderer) {
  const screen = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const uniforms = { picture: { value: null }, power: { value: 0 }, inside: { value: 0 } }
  const mat = new T.ShaderMaterial({
    uniforms,
    depthWrite: false,
    depthTest: false,
    vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `
 varying vec2 v;uniform sampler2D picture;uniform float power,inside;
 void main(){
 vec2 delta=v-vec2(.5,.54);
 float k=smoothstep(.19,.62,length(delta))*power*mix(1.,smoothstep(.34,.62,v.y),inside);
 vec3 c=texture2D(picture,v).rgb;
 if(k>.005){
 vec3 streak=vec3(0.);
 for(int i=1;i<=8;i++)streak+=texture2D(picture,v-delta*(float(i)*.009*k)).rgb;
 c=mix(c,streak*.125,.88);
 }
 gl_FragColor=vec4(c,1.);
 }`,
  })
  screen.add(new T.Mesh(new T.PlaneGeometry(2, 2), mat))
  const size = new T.Vector2()
  let texture = null
  return (amount, inside) => {
    if (amount < 0.01 || renderer.xr.isPresenting) return
    renderer.getDrawingBufferSize(size)
    if (!texture || size.x !== texture.image.width || size.y !== texture.image.height) {
      texture?.dispose()
      texture = new T.FramebufferTexture(size.x, size.y)
      texture.minFilter = texture.magFilter = T.LinearFilter
      uniforms.picture.value = texture
    }
    uniforms.power.value = amount
    uniforms.inside.value = inside ? 1 : 0
    renderer.copyFramebufferToTexture(texture)
    const auto = renderer.autoClear
    renderer.autoClear = false
    try {
      renderer.render(screen, camera)
    } finally {
      renderer.autoClear = auto
    }
  }
}
