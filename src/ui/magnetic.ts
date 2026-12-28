import { $$ } from './dom'

const REACH = 70
const PULL = 0.28

/** Magnetic buttons: lean toward a nearby mouse pointer. Skipped on touch screens. */
export function initMagnetic() {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return
  const magnets = $$('[data-magnetic]')
  let frame = 0

  addEventListener('pointermove', (event) => {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(() => {
      for (const magnet of magnets) {
        const box = magnet.getBoundingClientRect()
        if (!box.width) continue
        const dx = event.clientX - (box.left + box.width / 2)
        const dy = event.clientY - (box.top + box.height / 2)
        const near = Math.abs(dx) < box.width / 2 + REACH && Math.abs(dy) < box.height / 2 + REACH
        magnet.style.setProperty('--mx', near ? `${dx * PULL}px` : '0px')
        magnet.style.setProperty('--my', near ? `${dy * PULL}px` : '0px')
      }
    })
  })
}
