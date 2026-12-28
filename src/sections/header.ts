import { profile } from '../data/profile'
import { icons } from '../ui/icons'
import { holdButton } from './parts'

export const navLinks = [
  { href: '#how', label: 'How I work' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
] as const

const [firstName, surname] = [profile.name.split(' ')[0], profile.name.split(' ').slice(1).join(' ')]

export const header = () => `
  <header class="header" data-header>
    <a class="header__name" href="#top">${firstName}<span class="header__surname"> ${surname}</span></a>

    <nav class="pills header__nav" data-pills="nav" aria-label="Sections">
      <span class="pills__glider" aria-hidden="true"></span>
      ${navLinks.map((link) => `<a class="pills__item" data-pill href="${link.href}">${link.label}</a>`).join('')}
    </nav>

    <div class="header__tools">
      <div class="search" data-search>
        <input class="search__input" type="search" placeholder="Playwright, sign-off, PayFast" aria-label="Search this CV"
          autocomplete="off" spellcheck="false" tabindex="-1" data-testid="search-input" />
        <button class="icon-button search__toggle" type="button" aria-label="Search this CV" aria-expanded="false" data-testid="search-toggle">
          <span class="search__icon-open">${icons.search}</span><span class="search__icon-close">${icons.close}</span>
        </button>
        <ul class="search__results" role="listbox" aria-label="Search results" hidden></ul>
      </div>
      ${holdButton('Hold for CV', 'hold--compact')}
      <button class="icon-button header__menu" type="button" aria-label="Menu" aria-expanded="false" data-menu-trigger="nav" data-testid="menu-toggle">
        ${icons.menu}
      </button>
    </div>
  </header>

  <div class="menu" id="menu-nav" data-menu="nav" role="dialog" aria-label="Menu" hidden>
    ${navLinks.map((link) => `<a class="menu__link" href="${link.href}" data-menu-close>${link.label}</a>`).join('')}
  </div>

  <div class="menu menu--contact" id="menu-contact" data-menu="contact" role="dialog" aria-label="Contact details" hidden>
    <a class="menu__link" href="mailto:${profile.email}" data-menu-close>Email<span>${profile.email}</span></a>
    <a class="menu__link" href="tel:${profile.phone.replaceAll(' ', '')}" data-menu-close>Call<span>${profile.phone}</span></a>
    <a class="menu__link" href="${profile.linkedin}" target="_blank" rel="noopener" data-menu-close>LinkedIn<span>henri-john-plaatjies</span></a>
    <a class="menu__link" href="${profile.github}" target="_blank" rel="noopener" data-menu-close>GitHub<span>HenriJohn</span></a>
  </div>`
