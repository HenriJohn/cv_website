import {
  BufferAttribute,
  BufferGeometry,
  CatmullRomCurve3,
  Color,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  TubeGeometry,
  Vector3,
  WebGLRenderer,
} from 'three'
import { palette } from './palette'
import { createPlanet } from './planet'
import { createStation } from './stations'

export interface FlightScene {
  /** Scroll progress through the whole section, 0 to 1. */
  setProgress(progress: number): void
  start(): void
  stop(): void
}

const RADIUS = 10
const ALTITUDE = 0.95
/** How far behind the current point on the route the camera trails, as a share of the route. */
const TRAIL = 0.16
const SIDE_STEP = 0.3
const LOOK_HEIGHT = 0.78
const DAMPING = 5
const STAR_COUNT = 1600
const FAR_STATION_GROWTH = 1.1

const routeStart = new Vector3(-0.78, 0.42, 0.46).normalize()
const routeEnd = new Vector3(0.74, 0.38, 0.56).normalize()
const routeAngle = routeStart.angleTo(routeEnd)
const routeSide = routeStart.clone().cross(routeEnd).normalize()
const WORLD_UP = new Vector3(0, 1, 0)

/** Point on the great-circle route at `t` (0 is the first station, 1 the last), at a distance from the centre. */
function routeAt(t: number, distance: number, out = new Vector3()) {
  const a = Math.sin((1 - t) * routeAngle) / Math.sin(routeAngle)
  const b = Math.sin(t * routeAngle) / Math.sin(routeAngle)
  return out.set(0, 0, 0).addScaledVector(routeStart, a).addScaledVector(routeEnd, b).multiplyScalar(distance)
}

function createStars() {
  const positions = new Float32Array(STAR_COUNT * 3)
  const point = new Vector3()
  for (let i = 0; i < STAR_COUNT; i++) {
    point.randomDirection().multiplyScalar(MathUtils.randFloat(180, 360)).toArray(positions, i * 3)
  }
  const geometry = new BufferGeometry().setAttribute('position', new BufferAttribute(positions, 3))
  return new Points(geometry, new PointsMaterial({ color: palette.white, size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0.85 }))
}

function createRoute() {
  const points = Array.from({ length: 120 }, (_, i) => routeAt(i / 119, RADIUS + 0.02))
  const geometry = new TubeGeometry(new CatmullRomCurve3(points), 360, 0.018, 6)
  const ahead = new Mesh(geometry, new MeshBasicMaterial({ color: palette.sky, transparent: true, opacity: 0.28 }))
  const travelled = new Mesh(geometry.clone(), new MeshBasicMaterial({ color: palette.lime }))
  const indexCount = geometry.index!.count
  return {
    meshes: [ahead, travelled],
    setTravelled: (share: number) => travelled.geometry.setDrawRange(0, Math.floor((indexCount * share) / 3) * 3),
  }
}

export function createFlightScene(
  canvas: HTMLCanvasElement,
  stageCount: number,
  stageShare: number,
  onFirstFrame: () => void,
): FlightScene {
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.setClearColor(new Color(palette.ink))

  const scene = new Scene()
  const camera = new PerspectiveCamera(50, 1, 0.05, 800)
  const sun = routeAt(0.5, 1).addScaledVector(routeSide, 0.5).addScaledVector(WORLD_UP, 0.4).normalize()
  const route = createRoute()
  const stations = Array.from({ length: stageCount }, (_, i) => createStation(i, routeAt(i / (stageCount - 1), RADIUS)))
  scene.add(createPlanet(RADIUS, sun), createStars(), ...route.meshes, ...stations.map((station) => station.group))

  let width = 1
  let height = 1
  let target = 0
  let progress = 0
  let frame = 0
  let lastTime = 0
  let painted = false

  const flightPosition = new Vector3()
  const flightLook = new Vector3()
  const farPosition = new Vector3()
  const look = new Vector3()

  const resize = () => {
    width = canvas.clientWidth || 1
    height = canvas.clientHeight || 1
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.fov = width < height ? 58 : 50
    camera.updateProjectionMatrix()
  }

  /** Distance at which the whole planet sits comfortably in frame for this viewport. */
  const farDistance = () => {
    const halfVertical = MathUtils.degToRad(camera.fov / 2)
    const halfHorizontal = Math.atan(Math.tan(halfVertical) * camera.aspect)
    return RADIUS / Math.sin(Math.min(halfVertical * 0.86, halfHorizontal * 1.25))
  }

  const render = (now: number) => {
    frame = requestAnimationFrame(render)
    const time = now / 1000
    const delta = Math.min(time - lastTime, 0.1)
    lastTime = time
    progress = MathUtils.damp(progress, target, DAMPING, delta)

    const along = MathUtils.clamp(progress / stageShare, 0, 1)
    const pullOut = MathUtils.smootherstep((progress - stageShare) / (1 - stageShare), 0, 1)
    const portrait = width < height

    routeAt(along - TRAIL, RADIUS + ALTITUDE, flightPosition).addScaledVector(routeSide, SIDE_STEP)
    routeAt(along + 0.015, RADIUS + LOOK_HEIGHT, flightLook)
    routeAt(0.55, 1, farPosition)
      .addScaledVector(routeSide, -0.32)
      .normalize()
      .applyAxisAngle(WORLD_UP, Math.sin(time * 0.12) * 0.1)
      .multiplyScalar(farDistance())

    camera.up.copy(flightPosition).normalize().lerp(WORLD_UP, pullOut).normalize()
    camera.position.lerpVectors(flightPosition, farPosition, pullOut)
    camera.lookAt(look.copy(flightLook).multiplyScalar(1 - pullOut))

    // Keep the subject clear of the text: right of it on wide screens, above it on phones,
    // then low in the frame under the quote once pulled out.
    const shiftX = portrait ? 0 : -0.17 * (1 - pullOut)
    const shiftY = (portrait ? 0.14 : 0) * (1 - pullOut) - (portrait ? 0.24 : 0.3) * pullOut
    camera.setViewOffset(width, height, shiftX * width, shiftY * height, width, height)

    const stagePosition = along * (stageCount - 1)
    stations.forEach((station, i) => {
      const reached = Math.max(MathUtils.clamp(stagePosition - i + 1, 0, 1), pullOut)
      const focus = (1 - MathUtils.clamp(Math.abs(stagePosition - i) / 0.6, 0, 1)) * (1 - pullOut)
      station.update(reached, focus, time)
      // Grow the beacons as the camera leaves, so the route still reads from orbit.
      station.group.scale.setScalar(1 + FAR_STATION_GROWTH * pullOut)
    })
    route.setTravelled(Math.max(along, pullOut))

    renderer.render(scene, camera)
    if (!painted) {
      painted = true
      onFirstFrame()
    }
  }

  new ResizeObserver(resize).observe(canvas)
  resize()

  return {
    setProgress(next) {
      target = next
      // Jump straight there on the first call so the scene does not fly in from the start.
      if (!painted) progress = next
    },
    start() {
      if (frame) return
      lastTime = performance.now() / 1000
      frame = requestAnimationFrame(render)
    },
    stop() {
      cancelAnimationFrame(frame)
      frame = 0
    },
  }
}
