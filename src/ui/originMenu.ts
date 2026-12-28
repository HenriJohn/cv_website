import { $, $$ } from './dom'

const GAP = 10
const EDGE = 12

/**
 * Origin-aware menu: the panel opens next to whichever trigger was pressed and
 * grows out of that trigger's position.
 */
export function initOriginMenus() {
  let open: { panel: HTMLElement; trigger: HTMLElement } | null = null

  const close = () => {
    if (!open) return
    const { panel, trigger } = open
    open = null
    trigger.setAttribute('aria-expanded', 'false')
    panel.classList.remove('is-open')
    panel.addEventListener('transitionend', () => !panel.classList.contains('is-open') && (panel.hidden = true), { once: true })
  }

  const show = (panel: HTMLElement, trigger: HTMLElement) => {
    close()
    panel.hidden = false
    const from = trigger.getBoundingClientRect()
    const { offsetWidth: width, offsetHeight: height } = panel
    const left = Math.min(Math.max(EDGE, from.left + from.width / 2 - width / 2), innerWidth - width - EDGE)
    const fitsBelow = from.bottom + GAP + height <= innerHeight - EDGE
    const top = fitsBelow ? from.bottom + GAP : Math.max(EDGE, from.top - GAP - height)
    panel.style.left = `${left}px`
    panel.style.top = `${top}px`
    panel.style.transformOrigin = `${from.left + from.width / 2 - left}px ${fitsBelow ? 0 : height}px`
    void panel.offsetWidth // commit the start state so the opening transition runs
    panel.classList.add('is-open')
    trigger.setAttribute('aria-expanded', 'true')
    open = { panel, trigger }
  }

  for (const trigger of $$('[data-menu-trigger]')) {
    const panel = $(`[data-menu="${trigger.dataset.menuTrigger}"]`)
    if (!panel) continue
    trigger.addEventListener('click', (event) => {
      event.stopPropagation()
      if (open?.trigger === trigger) close()
      else show(panel, trigger)
    })
  }

  addEventListener('click', (event) => {
    const target = event.target as Element
    if (open && (!open.panel.contains(target) || target.closest('[data-menu-close]'))) close()
  })
  addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !open) return
    open.trigger.focus()
    close()
  })
  addEventListener('resize', close)
  addEventListener('scroll', close, { passive: true })
}
