import { $, $$ } from './dom'

export interface Pills {
  items: HTMLElement[]
  select(index: number): void
}

/** Tap pill glide: one highlight that slides to whichever item is active. */
export function createPills(root: HTMLElement, onSelect?: (index: number, item: HTMLElement) => void): Pills {
  const glider = $('.pills__glider', root)!
  const items = $$('[data-pill]', root)
  let active = -1

  const place = () => {
    const item = items[active]
    root.classList.toggle('is-ready', Boolean(item))
    if (!item) return
    glider.style.width = `${item.offsetWidth}px`
    glider.style.translate = `${item.offsetLeft}px 0`
  }

  const select = (index: number) => {
    if (index === active) return
    active = index
    items.forEach((item, i) => item.classList.toggle('is-active', i === index))
    place()
    const item = items[index]
    if (item && root.scrollWidth > root.clientWidth) {
      root.scrollTo({ left: item.offsetLeft - (root.clientWidth - item.offsetWidth) / 2, behavior: 'smooth' })
    }
  }

  items.forEach((item, index) =>
    item.addEventListener('click', () => {
      select(index)
      onSelect?.(index, item)
    }),
  )
  new ResizeObserver(place).observe(root)
  document.fonts.ready.then(place)

  return { items, select }
}
