import * as T from 'three'

// One scene draw. Reuse the depth resolve for occlusion and light shafts.
// The game HUD is drawn separately and the XR path skips the post pass entirely.
export function cinema(renderer, scene, camera) {
  const quad = new T.Scene(),
    lens = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const size = new T.Vector2(),
    direction = new T.Vector3(0.32, 0.23, -0.89).normalize(),
    sunPos = new T.Vector3()
  const uniforms = {
    style: { value: new T.Vector2() },
    picture: { value: null },
    zbuf: { value: null },
    pixel: { value: new T.Vector2() },
    light: { value: new T.Vector3() },
    toneMappingExposure: { value: 0.86 },
    planes: { value: new T.Vector2() },
  }
  const material = new T.ShaderMaterial({
    uniforms,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
    vertexShader: 'varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `
 #include <tonemapping_pars_fragment>
 varying vec2 p;
 uniform sampler2D picture,zbuf;
 uniform vec2 pixel,planes,style;
 uniform vec3 light;
 float depthAt(vec2 uv){
 float z=texture2D(zbuf,uv).r;
 return planes.x/(1.-z*(1.-planes.x/planes.y));
 }
 float blocked(float z,float nearZ,float farZ){
 // Opposite pairs reject planar slopes and far discontinuities.
 float a=1.-nearZ/z,b=1.-farZ/z;
 return smoothstep(.001,.023,a+b)*(1.-smoothstep(.035,.164,max(abs(a),abs(b))));
 }
 void main(){
 vec3 sceneRGB=texture2D(picture,p).rgb;
 float z=depthAt(p);
 vec3 bloom=vec3(0.),soft=vec3(0.);
 float occ=0.;
 vec2 ray=vec2(.927,.375);
 for(int i=0;i<6;i++){
 float radius=2.+float(i)*2.18;
 vec2 offset=ray*pixel*radius;
 if(z<2500.)occ+=blocked(z,depthAt(p+offset),depthAt(p-offset));
 vec3 a=texture2D(picture,p+offset).rgb,b=texture2D(picture,p-offset).rgb;
 soft+=a+b;
 bloom+=clamp(a-.78,0.,2.5)+clamp(b-.78,0.,2.5);
 ray=mat2(.362,.932,-.932,.362)*ray;
 }
 // Reuse samples for a light background defocus in the hangar only.
 sceneRGB=mix(sceneRGB,soft/12.,style.y*.24*smoothstep(24.,130.,z));
 sceneRGB*=1.-.035*occ;
 sceneRGB+=bloom*.016;
 vec2 delta=light.xy-p;
 float amount=(1.-smoothstep(.03,.51,length(delta)))*light.z*smoothstep(2.,80.,z);
 if(amount>.001){
 float scatter=0.;
 for(int i=1;i<=12;i++){
 vec2 at=p+delta*(float(i)*.075);
 scatter+=smoothstep(2500.,10500.,depthAt(at));
 }
 sceneRGB+=vec3(1.,.53,.19)*(.017*amount*scatter);
 }
 vec3 film=ACESFilmicToneMapping(sceneRGB);
 vec3 c=mix(min(sceneRGB,vec3(1.)),film,.73);
 c*=1.-style.x*.095*smoothstep(.12,.5,dot(p-.5,p-.5));
 gl_FragColor=linearToOutputTexel(vec4(c,1.));
 }`,
  })
  quad.add(new T.Mesh(new T.PlaneGeometry(2, 2), material))
  const key = scene.getObjectByName('Sun')
  let target,
    lastArena,
    enabled = false
  const hdr = renderer.extensions.has('EXT_color_buffer_float')
  renderer.shadowMap.type = T.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate = false
  return (active, ultra, exterior, hangar) => {
    if (active && lastArena !== key.userData.arena) {
      renderer.shadowMap.needsUpdate = true
      lastArena = key.userData.arena
    }
    if (active !== enabled) {
      enabled = active
      key.castShadow = renderer.shadowMap.enabled = enabled
      renderer.shadowMap.needsUpdate = enabled
      if (!enabled) {
        target?.dispose()
        target = null
      }
    }
    if (!enabled) {
      renderer.render(scene, camera)
      return
    }
    uniforms.style.value.set(exterior ? 1 : 0, hangar && ultra ? 1 : 0)
    renderer.getDrawingBufferSize(size)
    // Bound the resolve buffers on high-DPI desktops. The HUD retains native resolution.
    const scale = Math.min(1, Math.sqrt((ultra ? 4150000 : 2350000) / (size.x * size.y)))
    size.multiplyScalar(scale).floor()
    if (!target) {
      const type = hdr ? T.HalfFloatType : T.UnsignedByteType
      const gl = renderer.getContext()
      const supported = gl.getInternalformatParameter(
        gl.RENDERBUFFER,
        hdr ? gl.RGBA16F : gl.RGBA8,
        gl.SAMPLES,
      )
      target = new T.WebGLRenderTarget(size.x, size.y, {
        type,
        depthTexture: new T.DepthTexture(size.x, size.y),
        samples: Math.min(4, supported?.[0] || 0),
      })
      uniforms.picture.value = target.texture
      uniforms.zbuf.value = target.depthTexture
    }
    target.setSize(size.x, size.y)
    uniforms.pixel.value.set(1 / size.x, 1 / size.y)
    uniforms.planes.value.set(camera.near, camera.far)
    renderer.setRenderTarget(target)
    try {
      renderer.render(scene, camera)
    } finally {
      renderer.setRenderTarget(null)
    }
    sunPos.copy(direction).transformDirection(camera.matrixWorldInverse)
    const strength = T.MathUtils.smoothstep(-sunPos.z, 0.36, 0.82)
    sunPos.applyMatrix4(camera.projectionMatrix)
    uniforms.light.value.set(0.5 + 0.5 * sunPos.x, 0.5 + 0.5 * sunPos.y, strength)
    renderer.render(quad, lens)
  }
}
