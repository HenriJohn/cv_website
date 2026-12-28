import{a as e,i,o as n,r,s as t}from"./profile-B78jQsR6.js";document.querySelector(`#cv`).innerHTML=`
  <header class="cv__head">
    <div>
      <h1>${r.name}</h1>
      <p class="cv__title">${r.title}, ${r.company}</p>
    </div>
    <ul class="cv__contact">
      <li>${r.email}</li>
      <li>${r.phone}</li>
      <li>${r.location}</li>
      <li>${r.linkedin.replace(`https://`,``)}</li>
    </ul>
  </header>

  <section>
    <h2>Profile</h2>
    <p>${r.summary}</p>
    <p class="cv__flow">${n.map(e=>`<span>${e.title}</span>`).join(``)}</p>
  </section>

  <section>
    <h2>Experience</h2>
    ${i.map(e=>`
      <article class="cv__role">
        <div class="cv__role-head">
          <h3>${e.title}</h3>
          <p>${e.period}</p>
        </div>
        <p class="cv__where">${e.company}, ${e.location}</p>
        <ul>${e.details.map(e=>`<li>${e}</li>`).join(``)}</ul>
        ${e.tools.length?`<p class="cv__tools">${e.tools.join(` · `)}</p>`:``}
      </article>`).join(``)}
  </section>

  <section>
    <h2>Skills</h2>
    <dl class="cv__skills">
      ${e.map(e=>`<dt>${e.title}</dt><dd>${e.skills.join(`, `)}</dd>`).join(``)}
    </dl>
  </section>

  <section>
    <h2>Certification and education</h2>
    ${t.map(e=>`<div class="cv__role-head"><p><strong>${e.title}</strong>, ${e.place}</p><p>${e.period}</p></div>`).join(``)}
  </section>`;