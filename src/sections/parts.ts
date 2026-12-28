import { cvFile } from '../data/profile'
import { icons } from '../ui/icons'

/** Press-and-hold download button. Behaviour lives in ui/holdButton.ts. */
export const holdButton = (label = 'Hold to download CV', modifier = '') => `
  <button class="hold ${modifier}" type="button" data-hold-download="${cvFile.path}" data-filename="${cvFile.name}"
    data-label="${label}" data-magnetic data-testid="download-cv" aria-label="Download CV as PDF. Press and hold.">
    <span class="hold__body">
      <span class="hold__fill"></span>
      <span class="hold__content">${icons.download}<span class="hold__label">${label}</span></span>
    </span>
  </button>`

export const switchButton = (id: string, label: string, checked: boolean) => `
  <button class="switch" type="button" role="switch" id="${id}" aria-checked="${checked}" data-testid="${id}">
    <span class="switch__label">${label}</span>
    <span class="toggle"><span class="toggle__thumb"></span></span>
  </button>`
