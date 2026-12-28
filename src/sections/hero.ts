import { profile } from '../data/profile'
import { icons } from '../ui/icons'
import { holdButton } from './parts'

export const hero = () => `
  <section class="hero" id="top">
    <div class="wrap">
      <h1 class="hero__headline">${profile.headline}</h1>
      <p class="hero__intro">${profile.intro}</p>
      <div class="hero__actions">
        ${holdButton()}
        <button class="button button--outline" type="button" data-menu-trigger="contact" data-magnetic aria-expanded="false">Get in touch</button>
      </div>
      <ul class="hero__facts">${profile.facts.map((fact) => `<li>${fact}</li>`).join('')}</ul>
      <a class="hero__next" href="#how">${icons.arrowDown}<span>See how I work</span></a>
    </div>
  </section>`
