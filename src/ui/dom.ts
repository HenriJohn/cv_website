export const $ = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document) =>
  root.querySelector<T>(selector)

export const $$ = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document) =>
  [...root.querySelectorAll<T>(selector)]

export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value))

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Scrolls to an element and briefly highlights it, so a search hit is easy to spot. */
export function revealElement(target: Element | null) {
  if (!target) return
  target.scrollIntoView({ block: 'center', behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  target.classList.remove('is-found')
  requestAnimationFrame(() => target.classList.add('is-found'))
  setTimeout(() => target.classList.remove('is-found'), 2200)
}
