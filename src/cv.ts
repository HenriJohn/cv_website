import '@fontsource-variable/atkinson-hyperlegible-next/wght.css'
import './styles/tokens.css'
import './styles/cv.css'
import { profile, roles, skillGroups, stages, studies } from './data/profile'

/** The printable CV. `npm run cv:pdf` prints this page to public/cv.pdf. */
document.querySelector('#cv')!.innerHTML = `
  <header class="cv__head">
    <div>
      <h1>${profile.name}</h1>
      <p class="cv__title">${profile.title}, ${profile.company}</p>
    </div>
    <ul class="cv__contact">
      <li>${profile.email}</li>
      <li>${profile.phone}</li>
      <li>${profile.location}</li>
      <li>${profile.linkedin.replace('https://', '')}</li>
    </ul>
  </header>

  <section>
    <h2>Profile</h2>
    <p>${profile.summary}</p>
    <p class="cv__flow">${stages.map((stage) => `<span>${stage.title}</span>`).join('')}</p>
  </section>

  <section>
    <h2>Experience</h2>
    ${roles
      .map(
        (role) => `
      <article class="cv__role">
        <div class="cv__role-head">
          <h3>${role.title}</h3>
          <p>${role.period}</p>
        </div>
        <p class="cv__where">${role.company}, ${role.location}</p>
        <ul>${role.details.map((detail) => `<li>${detail}</li>`).join('')}</ul>
        ${role.tools.length ? `<p class="cv__tools">${role.tools.join(' · ')}</p>` : ''}
      </article>`,
      )
      .join('')}
  </section>

  <section>
    <h2>Skills</h2>
    <dl class="cv__skills">
      ${skillGroups.map((group) => `<dt>${group.title}</dt><dd>${group.skills.join(', ')}</dd>`).join('')}
    </dl>
  </section>

  <section>
    <h2>Certification and education</h2>
    ${studies
      .map((study) => `<div class="cv__role-head"><p><strong>${study.title}</strong>, ${study.place}</p><p>${study.period}</p></div>`)
      .join('')}
  </section>`
