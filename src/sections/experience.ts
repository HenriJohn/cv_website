import { roles, studies } from '../data/profile'
import { switchButton } from './parts'

export const experience = () => `
  <section class="experience" id="experience" data-experience>
    <div class="wrap">
      <div class="section-head">
        <h2>Where I have done it</h2>
        ${switchButton('detail-toggle', 'Full detail', false)}
      </div>
      <ol class="rows">
        ${roles
          .map(
            (role) => `
          <li class="row" id="role-${role.id}">
            <p class="row__when">${role.period}</p>
            <div class="row__what">
              <h3>${role.title}</h3>
              <p class="row__where">${role.company}, ${role.location}</p>
              <p class="row__summary">${role.summary}</p>
              <div class="row__more"><div>
                <ul class="row__details">${role.details.map((detail) => `<li>${detail}</li>`).join('')}</ul>
                ${role.tools.length ? `<p class="row__tools">${role.tools.join(' · ')}</p>` : ''}
              </div></div>
            </div>
          </li>`,
          )
          .join('')}
      </ol>

      <h2 class="experience__study" id="education">Certification and education</h2>
      <ol class="rows">
        ${studies
          .map(
            (study) => `
          <li class="row" id="study-${study.id}">
            <p class="row__when">${study.period}</p>
            <div class="row__what"><h3>${study.title}</h3><p class="row__where">${study.place}</p></div>
          </li>`,
          )
          .join('')}
      </ol>
    </div>
  </section>`
