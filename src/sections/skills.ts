import { skillGroups } from '../data/profile'

export const skills = () => `
  <section class="skills" id="skills" data-skills>
    <div class="wrap">
      <h2>What I test with</h2>
      <div class="pills pills--ink skills__tabs" data-pills="skills" role="tablist" aria-label="Skill groups">
        <span class="pills__glider" aria-hidden="true"></span>
        ${skillGroups
          .map(
            (group, i) =>
              `<button class="pills__item" type="button" role="tab" data-pill data-group="${group.id}" aria-selected="${i === 0}" aria-controls="skills-${group.id}">${group.title}</button>`,
          )
          .join('')}
      </div>
      ${skillGroups
        .map(
          (group, i) => `
        <ul class="skills__list" id="skills-${group.id}" role="tabpanel" aria-label="${group.title}" ${i === 0 ? '' : 'hidden'}>
          ${group.skills.map((skill, n) => `<li style="--n: ${n}" data-skill="${skill}">${skill}</li>`).join('')}
        </ul>`,
        )
        .join('')}
    </div>
  </section>`
