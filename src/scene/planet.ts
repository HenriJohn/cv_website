import { AdditiveBlending, BackSide, Color, Group, Mesh, ShaderMaterial, SphereGeometry, Vector3 } from 'three'
import { palette } from './palette'

const NOISE = /* glsl */ `
  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
      mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y),
      f.z);
  }
  float fbm(vec3 p) {
    float sum = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 5; i++) {
      sum += amplitude * noise(p);
      p *= 2.03;
      amplitude *= 0.5;
    }
    return sum;
  }
`

const surfaceVertex = /* glsl */ `
  varying vec3 vDirection;
  varying vec3 vWorldPosition;
  void main() {
    vDirection = normalize(position);
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorldPosition = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`

/** Two-tone continents with a faint latitude and longitude grid, so low flight reads as motion. */
const surfaceFragment = /* glsl */ `
  uniform vec3 uSun;
  uniform vec3 uOceanDeep;
  uniform vec3 uOcean;
  uniform vec3 uLand;
  uniform vec3 uLandHigh;
  uniform vec3 uGlow;
  varying vec3 vDirection;
  varying vec3 vWorldPosition;
  ${NOISE}
  const float PI = 3.141592653589793;
  const float GRID_CELLS = 48.0;

  void main() {
    vec3 n = normalize(vDirection);
    float height = fbm(n * 2.3 + 3.1);
    float land = smoothstep(0.5, 0.52, height);
    vec3 sea = mix(uOceanDeep, uOcean, smoothstep(0.28, 0.5, height));
    vec3 ground = mix(uLand, uLandHigh, smoothstep(0.54, 0.72, height));
    vec3 colour = mix(sea, ground, land);

    vec2 cell = vec2(asin(n.y), atan(n.z, n.x)) * (GRID_CELLS / PI);
    vec2 line = abs(fract(cell - 0.5) - 0.5) / fwidth(cell);
    colour += uGlow * (1.0 - min(min(line.x, line.y), 1.0)) * 0.22;

    float daylight = 0.3 + 0.8 * max(dot(n, uSun), 0.0);
    vec3 view = normalize(cameraPosition - vWorldPosition);
    float rim = pow(1.0 - max(dot(n, view), 0.0), 3.0);
    gl_FragColor = vec4(colour * daylight + uGlow * rim * 0.55, 1.0);
    #include <colorspace_fragment>
  }
`

const haloVertex = /* glsl */ `
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const haloFragment = /* glsl */ `
  uniform vec3 uGlow;
  varying vec3 vNormal;
  void main() {
    float strength = pow(clamp(0.62 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0, 1.0), 2.4);
    gl_FragColor = vec4(uGlow, 1.0) * strength;
    #include <colorspace_fragment>
  }
`

export function createPlanet(radius: number, sun: Vector3) {
  const surface = new Mesh(
    new SphereGeometry(radius, 128, 96),
    new ShaderMaterial({
      vertexShader: surfaceVertex,
      fragmentShader: surfaceFragment,
      uniforms: {
        uSun: { value: sun },
        uOceanDeep: { value: new Color(palette.oceanDeep) },
        uOcean: { value: new Color(palette.ocean) },
        uLand: { value: new Color(palette.land) },
        uLandHigh: { value: new Color(palette.landHigh) },
        uGlow: { value: new Color(palette.glow) },
      },
    }),
  )

  const halo = new Mesh(
    new SphereGeometry(radius * 1.045, 96, 64),
    new ShaderMaterial({
      vertexShader: haloVertex,
      fragmentShader: haloFragment,
      uniforms: { uGlow: { value: new Color(palette.glow) } },
      side: BackSide,
      blending: AdditiveBlending,
      transparent: true,
      depthWrite: false,
    }),
  )

  return new Group().add(surface, halo)
}
