import type { FlightScene } from '../scene/flightScene'
import { $, $$, clamp, prefersReducedMotion } from './dom'
import { createPills } from './pills'
import { bindSwitch } from './switch'

/** Share of the scroll spent visiting stages; the rest is the pull-out to the planet. */
export const STAGE_SHARE = 0.78
const QUOTE_AT = 0.45

export interface Flight {
  scrollToStage(index: number): void
}

/**
 * Drives the pinned 3D lifecycle section from scroll position. Falls back to a
 * plain list when motion is reduced, switched off, or WebGL is unavailable.
 */
export function initFlight(): Flight {
  const flight = $('[data-flight]')!
  const stage = $('.flight__stage', flight)!
  const canvas = $<HTMLCanvasElement>('.flight__canvas', flight)!
  const panels = $$('[data-panel]', flight)
  const quote = $('[data-quote]', flight)!
  const lastStage = panels.length - 1
  let scene: FlightScene | null = null
  let loading = false
  let flat = prefersReducedMotion()
  let activePanel = -1

  const scrollRange = () => flight.offsetHeight - innerHeight
  const flightTop = () => flight.getBoundingClientRect().top + scrollY

  const scrollToStage = (index: number) => {
    if (flat) return panels[index]?.scrollIntoView({ block: 'center' })
    scrollTo({ top: flightTop() + (index / lastStage) * STAGE_SHARE * scrollRange() + 1 })
  }

  const pills = createPills($('[data-pills="stages"]', flight)!, scrollToStage)

  const update = () => {
    if (flat) return
    const progress = clamp((scrollY - flightTop()) / scrollRange())
    const pullOut = clamp((progress - STAGE_SHARE) / (1 - STAGE_SHARE))
    const nearest = Math.round(clamp(progress / STAGE_SHARE) * lastStage)
    const current = pullOut > 0.18 ? -1 : nearest
    if (current !== activePanel) {
      activePanel = current
      panels.forEach((panel, i) => panel.classList.toggle('is-active', i === current))
    }
    pills.select(nearest)
    stage.classList.toggle('is-pulled-out', pullOut > 0.18)
    quote.classList.toggle('is-visible', pullOut > QUOTE_AT)
    scene?.setProgress(progress)
  }

  const loadScene = async () => {
    if (scene || loading || flat) return
    loading = true
    try {
      const { createFlightScene } = await import('../scene/flightScene')
      scene = createFlightScene(canvas, panels.length, STAGE_SHARE, () => flight.classList.add('is-live'))
      update()
      scene.start()
    } catch (error) {
      console.warn('3D flight unavailable, showing the plain list instead.', error)
      setFlat(true)
      toggle.set(false)
    } finally {
      loading = false
    }
  }

  const setFlat = (next: boolean) => {
    flat = next
    flight.classList.toggle('is-flat', flat)
    if (flat) scene?.stop()
    else if (scene) scene.start()
    activePanel = -1
    update()
  }

  const toggle = bindSwitch($('#flight-toggle'), (on) => {
    setFlat(!on)
    if (on) void loadScene()
  })
  toggle.set(!flat)
  setFlat(flat)

  // Load three.js only when the section is close, and render only while it is on screen.
  new IntersectionObserver(([entry]) => entry?.isIntersecting && void loadScene(), { rootMargin: '150% 0px' }).observe(flight)
  new IntersectionObserver(([entry]) => {
    if (!scene || flat) return
    if (entry?.isIntersecting) scene.start()
    else scene.stop()
  }).observe(flight)

  let frame = 0
  addEventListener(
    'scroll',
    () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    },
    { passive: true },
  )
  addEventListener('resize', update)
  update()

  return { scrollToStage }
}
