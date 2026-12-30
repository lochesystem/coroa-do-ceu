import * as T from 'three'
import { side, cell, terrainField, vents } from './arenas.js'

export function landscape(id, base) {
  const heights = terrainField(id)
  const xyz = new Float32Array(heights.length * 3),
    shade = new Float32Array(xyz.length),
    indices = []
  for (let i = 0; i < heights.length; i++) {
    const u = i % side,
      v = Math.floor(i / side),
      h = heights[i]
    xyz[i * 3] = u * cell - 3600
    xyz[i * 3 + 1] = h
    xyz[i * 3 + 2] = v * cell - 3600
    let light = 1
    if (h > 0)
      for (let d = 1; d < 56; d = Math.ceil(d * 1.46)) {
        const high = heights[i + Math.round(d * 0.36) - d * side] - h - cell * d * 0.25
        if (high > 0) light = Math.min(light, 1 - 0.65 * Math.min(1, high / (15 + d * 2)))
      }
    shade.set([light, 0.14 + 0.86 * light, 0.32 + 0.68 * light], 3 * i)
    if (
      u < side - 1 &&
      v < side - 1 &&
      Math.max(h, heights[i + 1], heights[i + side], heights[i + side + 1]) > -12
    )
      indices.push(i, i + side, i + 1, i + 1, i + side, i + side + 1)
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.BufferAttribute(xyz, 3))
  geo.setAttribute('color', new T.BufferAttribute(shade, 3))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  const rock = base.clone()
  rock.customProgramCacheKey = () => 'island-' + id
  rock.onBeforeCompile = (shader) => {
    base.onBeforeCompile(shader)
    shader.uniforms.vents = { value: vents.map((a) => new T.Vector4(...a)) }
    shader.fragmentShader =
      'uniform vec4 vents[4];\n' +
      shader.fragmentShader.replace(
        'diffuseColor.rgb*=texture2D(bayShade,loc.xz/7200.+.5).rgb;',
        id === 1
          ? `
    float snow=smoothstep(.34,.68,slopeY+.28*(seam-.5)+.36*grit+.00035*loc.y);
    vec3 cliff=mix(vec3(.012,.037,.087),vec3(.2,.37,.48),tint);
    vec3 ice=mix(vec3(.015,.29,.44),vec3(.36,.82,.97),seam+.08*band);
    cliff=mix(ice,cliff,smoothstep(68.,228.,loc.y+54.*moss.r));
    diffuseColor.rgb=vColor.rgb*mix(cliff,vec3(.77,.91,1.)*(.77+.34*moss.b+.12*grit),snow);
    green=snow;
   `
          : `
    vec3 basalt=mix(vec3(.021,.016,.032),vec3(.29,.106,.059),tint);
    basalt*=.68+.32*band+.26*grit;
    diffuseColor.rgb=vColor.rgb*mix(vec3(.09,.04,.048),basalt,smoothstep(2.,38.,loc.y));
    float fire=0.;
    for(int i=0;i<4;i++){
      vec2 qv=(loc.xz-vents[i].xy)/vents[i].z;
      float radius=length(qv);
      float angle=atan(qv.y,qv.x);
      float bend=.29*sin(radius*12.+sin(angle*4.))+.11*sin(radius*32.)+.04*sin(radius*72.);
      float river=abs(sin(angle*4.+bend+.29*macro.r+.14*hills.b+.065*seam+float(i)));
      float width=.018+.014/(radius+.06);
      float flow=(1.-smoothstep(width,width+.032+min(.08,fwidth(river)),river));
      float extent=.58+.22*sin(3.*angle+1.8)+.06*hills.x;
      flow*=1.-smoothstep(extent-.13,extent,radius);
      flow*=smoothstep(5.,76.,loc.y);
      fire=max(fire,max(1.-smoothstep(.11,.18,radius+.055*(seam-.5)),flow));
    }
    totalEmissiveRadiance+=vec3(2.8,.14,.008)*fire*(.65+.7*pebble.g)+vec3(1.4,.48,.03)*pow(fire,4.)*tint;
    green=0.;
   `,
      )
  }
  const mesh = new T.Mesh(geo, rock)
  mesh.castShadow = mesh.receiveShadow = true
  return mesh
}
