import '@fontsource-variable/atkinson-hyperlegible-next/wght.css'
import './styles/tokens.css'
import './styles/site.css'
import { buildSearchIndex } from './searchIndex'
import { contact } from './sections/contact'
import { experience } from './sections/experience'
import { header } from './sections/header'
import { hero } from './sections/hero'
import { lifecycle } from './sections/lifecycle'
import { skills } from './sections/skills'
import { $ } from './ui/dom'
import { initFlight } from './ui/flight'
import { initHoldButtons } from './ui/holdButton'
import { initMagnetic } from './ui/magnetic'
import { initNav } from './ui/nav'
import { initOriginMenus } from './ui/originMenu'
import { initSearch } from './ui/search'
import { initSkills } from './ui/skills'
import { bindSwitch } from './ui/switch'

$('#app')!.innerHTML = `${header()}<main>${hero()}${lifecycle()}${experience()}${skills()}${contact()}</main>`

const flight = initFlight()
const skillTabs = initSkills()
initNav()
initSearch(buildSearchIndex({ flight, showSkillGroup: skillTabs.showGroup }))
initOriginMenus()
initHoldButtons()
initMagnetic()
bindSwitch($('#detail-toggle'), (on) => $('[data-experience]')!.classList.toggle('is-detailed', on))
