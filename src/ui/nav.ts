import { $, $$ } from './dom'
import { createPills } from './pills'

/** Keeps the header pill on the section currently in view. */
export function initNav() {
  const pills = createPills($('[data-pills="nav"]')!)
  const sections = pills.items.map((item) => $(item.getAttribute('href')!))

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) pills.select(sections.indexOf(entry.target as HTMLElement))
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  )
  for (const section of sections) if (section) observer.observe(section)

  // Above the first section no pill applies.
  const hero = $('#top')
  if (hero) new IntersectionObserver(([entry]) => entry?.isIntersecting && pills.select(-1), { rootMargin: '-45% 0px -50% 0px' }).observe(hero)

  return $$('[data-pill]', $('[data-pills="nav"]')!)
}
