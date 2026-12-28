import { closingQuote, stages } from '../data/profile'
import { switchButton } from './parts'

export const lifecycle = () => `
  <section class="how" id="how">
    <div class="wrap how__intro">
      <h2>One feature, from requirement to production</h2>
      <p>This is the route every feature takes with me. ${stages.length} stops, and I own all of them. Scroll to fly it.</p>
      ${switchButton('flight-toggle', '3D flight', true)}
    </div>

    <div class="flight" data-flight style="--stage-count: ${stages.length}">
      <div class="flight__stage">
        <canvas class="flight__canvas" aria-hidden="true"></canvas>
        <div class="flight__skeleton" aria-hidden="true">
          <span class="bone bone--pillar"></span><span class="bone bone--pillar"></span><span class="bone bone--pillar"></span>
          <span class="bone bone--horizon"></span>
        </div>
        <div class="flight__scrim" aria-hidden="true"></div>

        <nav class="pills flight__pills" data-pills="stages" aria-label="QA life cycle stages">
          <span class="pills__glider" aria-hidden="true"></span>
          ${stages.map((stage, i) => `<button class="pills__item" type="button" data-pill data-stage="${i}">${stage.short}</button>`).join('')}
        </nav>

        <ol class="flight__panels">
          ${stages
            .map(
              (stage, i) => `
            <li class="panel" data-panel="${i}" id="stage-${stage.id}">
              <h3 class="panel__title"><span class="panel__number">${i + 1}</span>${stage.title}</h3>
              <p class="panel__body">${stage.body}</p>
            </li>`,
            )
            .join('')}
        </ol>

        <figure class="flight__quote" data-quote>
          <blockquote>${closingQuote.line}</blockquote>
          <figcaption>${closingQuote.punch}</figcaption>
          <span class="flight__planet" aria-hidden="true"></span>
        </figure>
      </div>
    </div>
  </section>`
