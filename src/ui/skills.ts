import { skillGroups } from '../data/profile'
import { $, $$ } from './dom'
import { createPills } from './pills'

export function initSkills() {
  const root = $('[data-skills]')!
  const lists = $$('.skills__list', root)

  const show = (index: number) => {
    lists.forEach((list, i) => (list.hidden = i !== index))
    pills.items.forEach((tab, i) => tab.setAttribute('aria-selected', String(i === index)))
  }
  const pills = createPills($('[data-pills="skills"]', root)!, show)
  pills.select(0)

  return {
    showGroup(id: string) {
      const index = skillGroups.findIndex((group) => group.id === id)
      pills.select(index)
      show(index)
    },
  }
}
