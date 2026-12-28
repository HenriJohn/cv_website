import { profile, roles, skillGroups, stages, studies } from './data/profile'
import { $, revealElement } from './ui/dom'
import type { Flight } from './ui/flight'
import type { SearchEntry } from './ui/search'

interface Targets {
  flight: Flight
  showSkillGroup(id: string): void
}

const reveal = (selector: string) => () => revealElement($(selector))

/** Everything on the page that search can jump to. */
export function buildSearchIndex({ flight, showSkillGroup }: Targets): SearchEntry[] {
  const stageEntries = stages.map((stage, i) => ({
    label: stage.title,
    where: 'How I work',
    go: () => flight.scrollToStage(i),
  }))

  const roleEntries = roles.flatMap((role) => [
    { label: role.title, where: role.company, go: reveal(`#role-${role.id}`) },
    { label: role.company, where: role.period, go: reveal(`#role-${role.id}`) },
    ...role.tools.map((tool) => ({ label: tool, where: `Used at ${role.company}`, go: reveal(`#role-${role.id}`) })),
  ])

  const skillEntries = skillGroups.flatMap((group) =>
    group.skills.map((skill) => ({
      label: skill,
      where: `Skills, ${group.title}`,
      go: () => {
        showSkillGroup(group.id)
        revealElement($(`[data-skill="${skill}"]`))
      },
    })),
  )

  const studyEntries = studies.map((study) => ({ label: study.title, where: study.place, go: reveal(`#study-${study.id}`) }))

  const contactEntries = [
    { label: 'Email', where: profile.email, go: reveal('#contact-email') },
    { label: 'Contact', where: 'Phone, LinkedIn, GitHub', go: reveal('#contact-email') },
    { label: 'Download CV', where: 'PDF', go: reveal('.contact__cv') },
  ]

  return [...stageEntries, ...skillEntries, ...roleEntries, ...studyEntries, ...contactEntries]
}
