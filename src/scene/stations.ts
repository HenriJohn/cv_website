import {
  BoxGeometry,
  type BufferGeometry,
  Color,
  CylinderGeometry,
  DoubleSide,
  EdgesGeometry,
  Group,
  IcosahedronGeometry,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  OctahedronGeometry,
  RingGeometry,
  SphereGeometry,
  TorusGeometry,
  Vector3,
} from 'three'
import { palette } from './palette'

const PILLAR_HEIGHT = 0.8
const EMBLEM_HEIGHT = 1.08
const UP = new Vector3(0, 1, 0)

type Part = [geometry: BufferGeometry, x?: number, y?: number, z?: number]

/** One floating shape per lifecycle stage, in stage order. */
const emblems: (() => Part[])[] = [
  // BRS review: a document
  () => [[new BoxGeometry(0.34, 0.46, 0.04)]],
  // Test creation: a stack of cases
  () => [-0.15, 0, 0.15].map((y) => [new BoxGeometry(0.4, 0.09, 0.4), 0, y] as Part),
  // Execution: a run loop
  () => [[new TorusGeometry(0.2, 0.065, 10, 32)]],
  // Evidence: a captured gem
  () => [[new OctahedronGeometry(0.27)]],
  // Sign-off: a stamp
  () => [[new CylinderGeometry(0.26, 0.26, 0.12, 6).rotateX(Math.PI / 2)]],
  // Post-deployment verification: a satellite in orbit
  () => [[new IcosahedronGeometry(0.17)], [new TorusGeometry(0.33, 0.012, 6, 48).rotateX(Math.PI / 2.6)]],
  // Training and support: two people
  () => [[new SphereGeometry(0.15, 20, 14), -0.13], [new SphereGeometry(0.15, 20, 14), 0.13]],
]

export interface Station {
  group: Group
  /** `reached` runs 0 to 1 as the flight arrives; `focus` peaks while this is the current stage. */
  update(reached: number, focus: number, time: number): void
}

const upcoming = new Color(palette.sky)
const passed = new Color(palette.lime)

export function createStation(index: number, position: Vector3): Station {
  const colour = new MeshBasicMaterial({ color: upcoming, transparent: true })
  const pulseColour = new MeshBasicMaterial({ color: passed, transparent: true, side: DoubleSide, depthWrite: false })
  const edges = new LineBasicMaterial({ color: palette.white, transparent: true, opacity: 0.9 })

  const pillar = new Mesh(new CylinderGeometry(0.014, 0.022, PILLAR_HEIGHT, 8).translate(0, PILLAR_HEIGHT / 2, 0), colour)
  const base = new Mesh(new RingGeometry(0.16, 0.2, 48).rotateX(-Math.PI / 2).translate(0, 0.012, 0), colour)
  const pulse = new Mesh(new RingGeometry(0.2, 0.225, 48).rotateX(-Math.PI / 2).translate(0, 0.014, 0), pulseColour)

  const emblem = new Group()
  emblem.position.y = EMBLEM_HEIGHT
  for (const [geometry, x = 0, y = 0, z = 0] of (emblems[index % emblems.length] ?? emblems[0]!)()) {
    geometry.translate(x, y, z)
    emblem.add(new Mesh(geometry, colour), new LineSegments(new EdgesGeometry(geometry, 20), edges))
  }

  const group = new Group().add(pillar, base, pulse, emblem)
  group.position.copy(position)
  group.quaternion.setFromUnitVectors(UP, position.clone().normalize())

  return {
    group,
    update(reached, focus, time) {
      colour.color.lerpColors(upcoming, passed, reached)
      colour.opacity = 0.55 + 0.45 * Math.max(reached, focus)
      emblem.scale.setScalar(1 + 0.3 * focus)
      emblem.rotation.y = time * 0.6 + index
      emblem.position.y = EMBLEM_HEIGHT + Math.sin(time * 1.4 + index) * 0.03

      const phase = (time * 0.5 + index * 0.37) % 1
      pulse.scale.setScalar(1 + phase * 3)
      pulseColour.opacity = (1 - phase) * 0.7 * reached
    },
  }
}
