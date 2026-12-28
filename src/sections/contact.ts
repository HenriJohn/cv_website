import { cvFile, profile } from '../data/profile'
import { icons } from '../ui/icons'
import { holdButton } from './parts'

export const contact = () => `
  <section class="contact" id="contact">
    <div class="wrap">
      <h2>Need someone to own QA from start to finish?</h2>
      <a class="contact__email" href="mailto:${profile.email}" id="contact-email">${profile.email}</a>
      <ul class="contact__links">
        <li><a href="tel:${profile.phone.replaceAll(' ', '')}">${profile.phone}</a></li>
        <li><a href="${profile.linkedin}" target="_blank" rel="noopener">LinkedIn ${icons.arrowOut}</a></li>
        <li><a href="${profile.github}" target="_blank" rel="noopener">GitHub ${icons.arrowOut}</a></li>
      </ul>
      <div class="contact__cv">
        ${holdButton()}
        <a class="contact__plain" href="${import.meta.env.BASE_URL}${cvFile.path}" download="${cvFile.name}">or tap here for the PDF</a>
      </div>
      <p class="contact__foot">${profile.name} · ${profile.location} · Found a bug on this page? Tell me, I will want to know.</p>
    </div>
  </section>`
