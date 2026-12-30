import * as T from 'three'
import { banks, density, weather, smooth } from './weather.js'

// One shared shadow footprint. The texture translates with the weather front.
function shadows() {
  const n = 384,
    pixels = new Uint8Array(n * n)
  for (const [x, y, z, r, , mist] of banks) {
    if (mist) continue
    const cx = ((x - 0.36 * y) / 9000) * n + n / 2,
      cz = ((z + y * 0.78) / 9000) * n + n / 2,
      R = (r * n) / 9000
    for (let b = Math.max(0, Math.floor(cz - R)); b <= cz + R && b < n; b++)
      for (let a = Math.max(0, Math.floor(cx - R)); a <= cx + R && a < n; a++) {
        const i = b * n + a
        pixels[i] = Math.max(
          pixels[i],
          255 * (1 - smooth(0.04, 1, ((a - cx) ** 2 + (b - cz) ** 2) / (R * R))),
        )
      }
  }
  const tex = new T.DataTexture(pixels, n, n, T.RedFormat)
  tex.minFilter = tex.magFilter = T.LinearFilter
  tex.needsUpdate = true
  return tex
}
export function cloudscape(scene, raw, lite) {
  const field = new T.Data3DTexture(raw, 80, 48, 160)
  field.format = T.RGFormat
  field.minFilter = field.magFilter = T.LinearFilter
  field.needsUpdate = true
  const front = { value: new T.Vector4() },
    tint = { value: new T.Color() },
    shade = { value: shadows() }
  const uniforms = { front, airTint: tint, cloudShade: shade }
  const geo = new T.InstancedBufferGeometry().copy(new T.SphereGeometry(1, 16, 10))
  const base = new T.InstancedBufferAttribute(new Float32Array(banks.length * 4), 4)
  const shape = new T.InstancedBufferAttribute(new Float32Array(banks.length * 4), 4)
  geo.setAttribute('centerR', base)
  geo.setAttribute('shape', shape)
  const mat = new T.ShaderMaterial({
    uniforms: { ...uniforms, volume: { value: field } },
    transparent: true,
    side: T.BackSide,
    depthWrite: false,
    vertexShader: `
    attribute vec4 centerR,shape;
    varying vec3 origin,extent,point;
    varying vec2 rotation; varying float tile,haze;
    void main(){
     origin=centerR.xyz; extent=vec3(centerR.w,shape.x,centerR.w);
     point=origin+position*extent;
     tile=shape.y; rotation=shape.zw; haze=step(shape.x,136.);
     gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
    }`,
    fragmentShader: `
    uniform highp sampler3D volume;
    uniform mat4 projectionMatrix;
    uniform vec4 front;
    uniform vec3 airTint;
    varying vec3 origin,extent,point;
    varying vec2 rotation; varying float tile,haze;
    void main(){
      vec3 dir=normalize(point-cameraPosition);
      vec3 v=dir/extent,o=(cameraPosition-origin)/extent;
      float a=dot(v,v), b=dot(v,o), disc=b*b-a*(dot(o,o)-1.);
      if(disc<=0.)discard;
      float root=sqrt(disc),nearT=max(32.,(-b-root)/a),farT=(-b+root)/a;
      if(farT<=nearT)discard;
      const int STEPS=${lite ? 6 : 11};
      // Avoid expensive volume reads beyond the visible deck.
      if(nearT>4900.)discard;
      float ds=(farT-nearT)/float(STEPS);
      float trans=1.,illum=0.,weight=0.;
      mat2 spin=mat2(rotation.x,rotation.y,-rotation.y,rotation.x);
      for(int i=0;i<STEPS;i++){
        float t=nearT+(float(i)+.5)*ds;
        vec3 p=o+v*t;
        p.xz=spin*p.xz;
        vec3 uv=p*.5+.5;
        uv.z=(uv.z+tile)*.5;
        vec2 sampleRG=texture(volume,uv).rg;
        float extinction=sampleRG.r*mix(.0057,.0011,haze)*(.55+.76*front.z);
        float absorb=trans*(1.-exp(-extinction*ds));
        illum+=absorb*(sampleRG.g*.74+.26*uv.y);
        weight+=absorb*t;
        trans-=absorb;
        if(trans<.025)break;
      }
      float alpha=1.-trans;
      if(alpha<.006)discard;
      float depth=weight/alpha;
      // Local detail is fixed in the air mass. The two eyes sample the same wisps.
      if(front.w>.06 && nearT<125.){
        vec3 local=(cameraPosition+dir*87.-origin)/extent;
        float wisp=texture(volume,local*.31+vec3(.5,.5,.25)).r;
        illum+=alpha*front.w*(wisp-.5)*.24*(1.-smoothstep(32.,125.,nearT));
      }
      float sun=max(0.,dot(dir,normalize(vec3(.32,.23,-.89))));
      vec3 col=mix(airTint*vec3(.71,.76,.84),vec3(1.,.99,.972),min(1.,illum/alpha*1.14));
      col+=vec3(.3,.185,.064)*pow(sun,8.)*(1.16-alpha);
      col=mix(col,airTint,.48*haze+.33*smoothstep(700.,3600.,depth));
      alpha*=1.-smoothstep(2900.,4900.,depth);
      // Occlude at the front of the dense core, never over the cockpit.
      vec4 clip=projectionMatrix*viewMatrix*vec4(cameraPosition+dir*mix(nearT,depth,.43),1.);
      gl_FragDepth=.5+.5*clip.z/clip.w;
      gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(vec4(col,alpha)));
    }`,
  })
  const clouds = new T.Mesh(geo, mat)
  clouds.frustumCulled = false
  clouds.renderOrder = -8
  scene.add(clouds)
  const order = banks.map((_, i) => ({ i, d: 0 }))
  function update(t, eye, arena) {
    const w = weather(t, arena)
    const inside = density(eye, w)
    front.value.set(w.x, w.z, w.strength, inside)
    tint.value.setRGB(
      ...[
        [0.83, 0.88, 0.94],
        [0.71, 0.82, 0.93],
        [0.93, 0.72, 0.63],
      ][arena],
    )
    for (const item of order) {
      const a = banks[item.i]
      item.d = (eye.x - a[0] - w.x) ** 2 + (eye.y - a[1]) ** 2 + (eye.z - a[2] - w.z) ** 2
    }
    order.sort((a, b) => b.d - a.d)
    let k = 0
    for (const { i, d } of order) {
      const [x, y, z, r, h] = banks[i]
      if (d > (4900 + r) ** 2) continue
      base.setXYZW(k, x + w.x, y, z + w.z, r)
      shape.setXYZW(k++, h, i % 2, Math.cos(i * 2.4), Math.sin(i * 2.4))
    }
    base.needsUpdate = shape.needsUpdate = true
    geo.instanceCount = k
    return inside
  }
  return { uniforms, update }
}
