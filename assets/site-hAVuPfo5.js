import{a as e,i as t,n,o as r,r as i,s as a,t as o}from"./profile-B78jQsR6.js";var s=(e,t=document)=>t.querySelector(e),c=(e,t=document)=>[...t.querySelectorAll(e)],l=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),u=()=>matchMedia(`(prefers-reduced-motion: reduce)`).matches;function d(e){e&&(e.scrollIntoView({block:`center`,behavior:u()?`auto`:`smooth`}),e.classList.remove(`is-found`),requestAnimationFrame(()=>e.classList.add(`is-found`)),setTimeout(()=>e.classList.remove(`is-found`),2200))}var f=e=>()=>d(s(e)),p=e=>`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,m={search:p(`<circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/>`),menu:p(`<path d="M4 7h16M4 12h16M4 17h16"/>`),close:p(`<path d="M6 6l12 12M18 6 6 18"/>`),download:p(`<path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 20h14"/>`),check:p(`<path d="m5 12.5 4.5 4.5L19 7.5"/>`),arrowDown:p(`<path d="M12 5v14m0 0-6-6m6 6 6-6"/>`),arrowOut:p(`<path d="M7 17 17 7M9 7h8v8"/>`)},h=(e=`Hold to download CV`,t=``)=>`
  <button class="hold ${t}" type="button" data-hold-download="${n.path}" data-filename="${n.name}"
    data-label="${e}" data-magnetic data-testid="download-cv" aria-label="Download CV as PDF. Press and hold.">
    <span class="hold__body">
      <span class="hold__fill"></span>
      <span class="hold__content">${m.download}<span class="hold__label">${e}</span></span>
    </span>
  </button>`,g=(e,t,n)=>`
  <button class="switch" type="button" role="switch" id="${e}" aria-checked="${n}" data-testid="${e}">
    <span class="switch__label">${t}</span>
    <span class="toggle"><span class="toggle__thumb"></span></span>
  </button>`,_=[{href:`#how`,label:`How I work`},{href:`#experience`,label:`Experience`},{href:`#skills`,label:`Skills`},{href:`#contact`,label:`Contact`}],[v,y]=[i.name.split(` `)[0],i.name.split(` `).slice(1).join(` `)];function b(e,t){let n=s(`.pills__glider`,e),r=c(`[data-pill]`,e),i=-1,a=()=>{let t=r[i];e.classList.toggle(`is-ready`,!!t),t&&(n.style.width=`${t.offsetWidth}px`,n.style.translate=`${t.offsetLeft}px 0`)},o=t=>{if(t===i)return;i=t,r.forEach((e,n)=>e.classList.toggle(`is-active`,n===t)),a();let n=r[t];n&&e.scrollWidth>e.clientWidth&&e.scrollTo({left:n.offsetLeft-(e.clientWidth-n.offsetWidth)/2,behavior:`smooth`})};return r.forEach((e,n)=>e.addEventListener(`click`,()=>{o(n),t?.(n,e)})),new ResizeObserver(a).observe(e),document.fonts.ready.then(a),{items:r,select:o}}function x(e,t){let n=t=>e?.setAttribute(`aria-checked`,String(t));return e?.addEventListener(`click`,()=>{let r=e.getAttribute(`aria-checked`)!==`true`;n(r),t(r)}),{set:n}}var S=`modulepreload`,C={},w={},T=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},E=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e){return`/cv_website/`+e}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return T(C,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?w[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:S,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete w[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(w[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},D=750,O=700,k=2600;async function A(e,t){let n=await fetch(e);if(!n.ok||!n.body)throw Error(`Download failed: ${n.status}`);let r=Number(n.headers.get(`content-length`))||0,i=n.body.getReader(),a=[],o=0;for(;;){let{done:e,value:n}=await i.read();if(e)break;a.push(n),o+=n.length,r&&t(o/r)}return t(1),new Blob(a,{type:`application/pdf`})}function j(e,t){let n=Object.assign(document.createElement(`a`),{href:URL.createObjectURL(e),download:t});n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),1e4)}s(`#app`).innerHTML=`
  <header class="header" data-header>
    <a class="header__name" href="#top">${v}<span class="header__surname"> ${y}</span></a>

    <nav class="pills header__nav" data-pills="nav" aria-label="Sections">
      <span class="pills__glider" aria-hidden="true"></span>
      ${_.map(e=>`<a class="pills__item" data-pill href="${e.href}">${e.label}</a>`).join(``)}
    </nav>

    <div class="header__tools">
      <div class="search" data-search>
        <input class="search__input" type="search" placeholder="Playwright, sign-off, PayFast" aria-label="Search this CV"
          autocomplete="off" spellcheck="false" tabindex="-1" data-testid="search-input" />
        <button class="icon-button search__toggle" type="button" aria-label="Search this CV" aria-expanded="false" data-testid="search-toggle">
          <span class="search__icon-open">${m.search}</span><span class="search__icon-close">${m.close}</span>
        </button>
        <ul class="search__results" role="listbox" aria-label="Search results" hidden></ul>
      </div>
      ${h(`Hold for CV`,`hold--compact`)}
      <button class="icon-button header__menu" type="button" aria-label="Menu" aria-expanded="false" data-menu-trigger="nav" data-testid="menu-toggle">
        ${m.menu}
      </button>
    </div>
  </header>

  <div class="menu" id="menu-nav" data-menu="nav" role="dialog" aria-label="Menu" hidden>
    ${_.map(e=>`<a class="menu__link" href="${e.href}" data-menu-close>${e.label}</a>`).join(``)}
  </div>

  <div class="menu menu--contact" id="menu-contact" data-menu="contact" role="dialog" aria-label="Contact details" hidden>
    <a class="menu__link" href="mailto:${i.email}" data-menu-close>Email<span>${i.email}</span></a>
    <a class="menu__link" href="tel:${i.phone.replaceAll(` `,``)}" data-menu-close>Call<span>${i.phone}</span></a>
    <a class="menu__link" href="${i.linkedin}" target="_blank" rel="noopener" data-menu-close>LinkedIn<span>henri-john-plaatjies</span></a>
    <a class="menu__link" href="${i.github}" target="_blank" rel="noopener" data-menu-close>GitHub<span>HenriJohn</span></a>
  </div><main>
  <section class="hero" id="top">
    <div class="wrap">
      <h1 class="hero__headline">${i.headline}</h1>
      <p class="hero__intro">${i.intro}</p>
      <div class="hero__actions">
        ${h()}
        <button class="button button--outline" type="button" data-menu-trigger="contact" data-magnetic aria-expanded="false">Get in touch</button>
      </div>
      <ul class="hero__facts">${i.facts.map(e=>`<li>${e}</li>`).join(``)}</ul>
      <a class="hero__next" href="#how">${m.arrowDown}<span>See how I work</span></a>
    </div>
  </section>
  <section class="how" id="how">
    <div class="wrap how__intro">
      <h2>One feature, from requirement to production</h2>
      <p>This is the route every feature takes with me. ${r.length} stops, and I own all of them. Scroll to fly it.</p>
      ${g(`flight-toggle`,`3D flight`,!0)}
    </div>

    <div class="flight" data-flight style="--stage-count: ${r.length}">
      <div class="flight__stage">
        <canvas class="flight__canvas" aria-hidden="true"></canvas>
        <div class="flight__skeleton" aria-hidden="true">
          <span class="bone bone--pillar"></span><span class="bone bone--pillar"></span><span class="bone bone--pillar"></span>
          <span class="bone bone--horizon"></span>
        </div>
        <div class="flight__scrim" aria-hidden="true"></div>

        <nav class="pills flight__pills" data-pills="stages" aria-label="QA life cycle stages">
          <span class="pills__glider" aria-hidden="true"></span>
          ${r.map((e,t)=>`<button class="pills__item" type="button" data-pill data-stage="${t}">${e.short}</button>`).join(``)}
        </nav>

        <ol class="flight__panels">
          ${r.map((e,t)=>`
            <li class="panel" data-panel="${t}" id="stage-${e.id}">
              <h3 class="panel__title"><span class="panel__number">${t+1}</span>${e.title}</h3>
              <p class="panel__body">${e.body}</p>
            </li>`).join(``)}
        </ol>

        <figure class="flight__quote" data-quote>
          <blockquote>${o.line}</blockquote>
          <figcaption>${o.punch}</figcaption>
          <span class="flight__planet" aria-hidden="true"></span>
        </figure>
      </div>
    </div>
  </section>
  <section class="experience" id="experience" data-experience>
    <div class="wrap">
      <div class="section-head">
        <h2>Where I have done it</h2>
        ${g(`detail-toggle`,`Full detail`,!1)}
      </div>
      <ol class="rows">
        ${t.map(e=>`
          <li class="row" id="role-${e.id}">
            <p class="row__when">${e.period}</p>
            <div class="row__what">
              <h3>${e.title}</h3>
              <p class="row__where">${e.company}, ${e.location}</p>
              <p class="row__summary">${e.summary}</p>
              <div class="row__more"><div>
                <ul class="row__details">${e.details.map(e=>`<li>${e}</li>`).join(``)}</ul>
                ${e.tools.length?`<p class="row__tools">${e.tools.join(` · `)}</p>`:``}
              </div></div>
            </div>
          </li>`).join(``)}
      </ol>

      <h2 class="experience__study" id="education">Certification and education</h2>
      <ol class="rows">
        ${a.map(e=>`
          <li class="row" id="study-${e.id}">
            <p class="row__when">${e.period}</p>
            <div class="row__what"><h3>${e.title}</h3><p class="row__where">${e.place}</p></div>
          </li>`).join(``)}
      </ol>
    </div>
  </section>
  <section class="skills" id="skills" data-skills>
    <div class="wrap">
      <h2>What I test with</h2>
      <div class="pills pills--ink skills__tabs" data-pills="skills" role="tablist" aria-label="Skill groups">
        <span class="pills__glider" aria-hidden="true"></span>
        ${e.map((e,t)=>`<button class="pills__item" type="button" role="tab" data-pill data-group="${e.id}" aria-selected="${t===0}" aria-controls="skills-${e.id}">${e.title}</button>`).join(``)}
      </div>
      ${e.map((e,t)=>`
        <ul class="skills__list" id="skills-${e.id}" role="tabpanel" aria-label="${e.title}" ${t===0?``:`hidden`}>
          ${e.skills.map((e,t)=>`<li style="--n: ${t}" data-skill="${e}">${e}</li>`).join(``)}
        </ul>`).join(``)}
    </div>
  </section>
  <section class="contact" id="contact">
    <div class="wrap">
      <h2>Need someone to own QA from start to finish?</h2>
      <a class="contact__email" href="mailto:${i.email}" id="contact-email">${i.email}</a>
      <ul class="contact__links">
        <li><a href="tel:${i.phone.replaceAll(` `,``)}">${i.phone}</a></li>
        <li><a href="${i.linkedin}" target="_blank" rel="noopener">LinkedIn ${m.arrowOut}</a></li>
        <li><a href="${i.github}" target="_blank" rel="noopener">GitHub ${m.arrowOut}</a></li>
      </ul>
      <div class="contact__cv">
        ${h()}
        <a class="contact__plain" href="/cv_website/${n.path}" download="${n.name}">or tap here for the PDF</a>
      </div>
      <p class="contact__foot">${i.name} · ${i.location} · Found a bug on this page? Tell me, I will want to know.</p>
    </div>
  </section></main>`;var M=function(){let e=s(`[data-flight]`),t=s(`.flight__stage`,e),n=s(`.flight__canvas`,e),r=c(`[data-panel]`,e),i=s(`[data-quote]`,e),a=r.length-1,o=null,d=!1,f=u(),p=-1,m=()=>e.offsetHeight-innerHeight,h=()=>e.getBoundingClientRect().top+scrollY,g=e=>{if(f)return r[e]?.scrollIntoView({block:`center`});scrollTo({top:h()+e/a*.78*m()+1})},_=b(s(`[data-pills="stages"]`,e),g),v=()=>{if(f)return;let e=l((scrollY-h())/m()),n=l((e-.78)/.21999999999999997),s=Math.round(l(e/.78)*a),c=n>.18?-1:s;c!==p&&(p=c,r.forEach((e,t)=>e.classList.toggle(`is-active`,t===c))),_.select(s),t.classList.toggle(`is-pulled-out`,n>.18),i.classList.toggle(`is-visible`,n>.45),o?.setProgress(e)},y=async()=>{if(!(o||d||f)){d=!0;try{let{createFlightScene:t}=await E(async()=>{let{createFlightScene:e}=await import(`./flightScene-KK2LFufE.js`);return{createFlightScene:e}},[]);o=t(n,r.length,.78,()=>e.classList.add(`is-live`)),v(),o.start()}catch(e){console.warn(`3D flight unavailable, showing the plain list instead.`,e),S(!0),C.set(!1)}finally{d=!1}}},S=t=>{f=t,e.classList.toggle(`is-flat`,f),f?o?.stop():o&&o.start(),p=-1,v()},C=x(s(`#flight-toggle`),e=>{S(!e),e&&y()});C.set(!f),S(f),new IntersectionObserver(([e])=>e?.isIntersecting&&void y(),{rootMargin:`150% 0px`}).observe(e),new IntersectionObserver(([e])=>{o&&!f&&(e?.isIntersecting?o.start():o.stop())}).observe(e);let w=0;return addEventListener(`scroll`,()=>{cancelAnimationFrame(w),w=requestAnimationFrame(v)},{passive:!0}),addEventListener(`resize`,v),v(),{scrollToStage:g}}(),N=function(){let t=s(`[data-skills]`),n=c(`.skills__list`,t),r=e=>{n.forEach((t,n)=>t.hidden=n!==e),i.items.forEach((t,n)=>t.setAttribute(`aria-selected`,String(n===e)))},i=b(s(`[data-pills="skills"]`,t),r);return i.select(0),{showGroup(t){let n=e.findIndex(e=>e.id===t);i.select(n),r(n)}}}();(function(){let e=b(s(`[data-pills="nav"]`)),t=e.items.map(e=>s(e.getAttribute(`href`))),n=new IntersectionObserver(n=>{for(let r of n)r.isIntersecting&&e.select(t.indexOf(r.target))},{rootMargin:`-45% 0px -50% 0px`});for(let e of t)e&&n.observe(e);let r=s(`#top`);return r&&new IntersectionObserver(([t])=>t?.isIntersecting&&e.select(-1),{rootMargin:`-45% 0px -50% 0px`}).observe(r),c(`[data-pill]`,s(`[data-pills="nav"]`))})(),function(e){let t=s(`[data-search]`),n=s(`[data-header]`),r=s(`.search__input`,t),i=s(`.search__toggle`,t),a=s(`.search__results`,t),o=[],c=0,l=()=>{a.hidden=!r.value.trim(),a.innerHTML=o.length?o.map((e,t)=>`<li role="option" aria-selected="${t===c}" data-index="${t}"><strong>${e.label}</strong><span>${e.where}</span></li>`).join(``):`<li class="search__empty">Nothing on this CV matches that.</li>`},u=e=>{if(t.classList.toggle(`is-open`,e),n.classList.toggle(`has-search`,e),i.setAttribute(`aria-expanded`,String(e)),i.setAttribute(`aria-label`,e?`Close search`:`Search this CV`),r.tabIndex=e?0:-1,e)return r.focus();r.value=``,o=[],a.hidden=!0},d=e=>{let t=o[e];t&&(u(!1),t.go())};i.addEventListener(`click`,()=>u(!t.classList.contains(`is-open`))),r.addEventListener(`input`,()=>{o=function(e,t){let n=t.toLowerCase().split(/\s+/).filter(Boolean);return n.length?e.map(e=>({entry:e,text:`${e.label} ${e.where}`.toLowerCase()})).filter(({text:e})=>n.every(t=>e.includes(t))).sort((e,t)=>Number(t.text.startsWith(n[0]))-Number(e.text.startsWith(n[0]))).slice(0,7).map(({entry:e})=>e):[]}(e,r.value),c=0,l()}),r.addEventListener(`keydown`,e=>{if(e.key===`Escape`)return u(!1),i.focus();if(e.key===`Enter`)return d(c);let t=e.key===`ArrowDown`?1:e.key===`ArrowUp`?-1:0;t&&o.length&&(e.preventDefault(),c=(c+t+o.length)%o.length,l())}),a.addEventListener(`click`,e=>{let t=e.target.closest(`[data-index]`);t&&d(Number(t.dataset.index))}),addEventListener(`click`,e=>{t.classList.contains(`is-open`)&&!t.contains(e.target)&&u(!1)}),addEventListener(`keydown`,e=>{e.key===`/`&&document.activeElement!==r&&(e.preventDefault(),u(!0))})}(function({flight:n,showSkillGroup:o}){let c=r.map((e,t)=>({label:e.title,where:`How I work`,go:()=>n.scrollToStage(t)})),l=t.flatMap(e=>[{label:e.title,where:e.company,go:f(`#role-${e.id}`)},{label:e.company,where:e.period,go:f(`#role-${e.id}`)},...e.tools.map(t=>({label:t,where:`Used at ${e.company}`,go:f(`#role-${e.id}`)}))]),u=e.flatMap(e=>e.skills.map(t=>({label:t,where:`Skills, ${e.title}`,go:()=>{o(e.id),d(s(`[data-skill="${t}"]`))}}))),p=a.map(e=>({label:e.title,where:e.place,go:f(`#study-${e.id}`)})),m=[{label:`Email`,where:i.email,go:f(`#contact-email`)},{label:`Contact`,where:`Phone, LinkedIn, GitHub`,go:f(`#contact-email`)},{label:`Download CV`,where:`PDF`,go:f(`.contact__cv`)}];return[...c,...u,...l,...p,...m]}({flight:M,showSkillGroup:N.showGroup})),function(){let e=null,t=()=>{if(!e)return;let{panel:t,trigger:n}=e;e=null,n.setAttribute(`aria-expanded`,`false`),t.classList.remove(`is-open`),t.addEventListener(`transitionend`,()=>!t.classList.contains(`is-open`)&&(t.hidden=!0),{once:!0})},n=(n,r)=>{t(),n.hidden=!1;let i=r.getBoundingClientRect(),{offsetWidth:a,offsetHeight:o}=n,s=Math.min(Math.max(12,i.left+i.width/2-a/2),innerWidth-a-12),c=i.bottom+10+o<=innerHeight-12,l=c?i.bottom+10:Math.max(12,i.top-10-o);n.style.left=`${s}px`,n.style.top=`${l}px`,n.style.transformOrigin=`${i.left+i.width/2-s}px ${c?0:o}px`,n.offsetWidth,n.classList.add(`is-open`),r.setAttribute(`aria-expanded`,`true`),e={panel:n,trigger:r}};for(let r of c(`[data-menu-trigger]`)){let i=s(`[data-menu="${r.dataset.menuTrigger}"]`);i&&r.addEventListener(`click`,a=>{a.stopPropagation(),e?.trigger===r?t():n(i,r)})}addEventListener(`click`,n=>{let r=n.target;e&&(!e.panel.contains(r)||r.closest(`[data-menu-close]`))&&t()}),addEventListener(`keydown`,n=>{n.key===`Escape`&&e&&(e.trigger.focus(),t())}),addEventListener(`resize`,t),addEventListener(`scroll`,t,{passive:!0})}(),c(`[data-hold-download]`).forEach(function(e){let t=s(`.hold__label`,e),n=e.dataset.label??t.textContent??``,r=`/cv_website/${e.dataset.holdDownload}`,i=e.dataset.filename??`cv.pdf`,a=`idle`,o=0,c=0,l=!1,u=(r,i=n)=>{a=r,e.dataset.state=r,t.textContent=i},d=e=>{clearTimeout(c),c=window.setTimeout(()=>u(`idle`),e)},f=async()=>{u(`loading`,`Downloading`);let t=performance.now(),n=0,a=0,o=()=>{let r=Math.min(n,(performance.now()-t)/O);e.style.setProperty(`--progress`,r.toFixed(3)),r<1&&(a=requestAnimationFrame(o))};o();try{let e=await A(r,e=>n=e);await new Promise(e=>setTimeout(e,Math.max(0,O-(performance.now()-t)))),j(e,i),u(`done`,`CV downloaded`)}catch{location.href=r,u(`idle`)}finally{cancelAnimationFrame(a),d(k)}},p=()=>{a!==`loading`&&a!==`holding`&&(clearTimeout(c),l=!0,u(`holding`),o=window.setTimeout(f,D))},m=()=>{a===`holding`&&(clearTimeout(o),u(`nudge`,`Keep holding`),d(1400))};e.style.setProperty(`--hold-ms`,`${D}ms`),e.addEventListener(`pointerdown`,e=>e.button===0&&p());for(let t of[`pointerup`,`pointerleave`,`pointercancel`,`blur`])e.addEventListener(t,m);e.addEventListener(`keydown`,e=>{e.key!==` `&&e.key!==`Enter`||e.repeat||p()}),e.addEventListener(`keyup`,m),e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`click`,()=>{!l&&a===`idle`&&f(),l=!1})}),function(){if(!matchMedia(`(hover: hover) and (pointer: fine)`).matches)return;let e=c(`[data-magnetic]`),t=0;addEventListener(`pointermove`,n=>{cancelAnimationFrame(t),t=requestAnimationFrame(()=>{for(let t of e){let e=t.getBoundingClientRect();if(!e.width)continue;let r=n.clientX-(e.left+e.width/2),i=n.clientY-(e.top+e.height/2),a=Math.abs(r)<e.width/2+70&&Math.abs(i)<e.height/2+70;t.style.setProperty(`--mx`,a?`${r*.28}px`:`0px`),t.style.setProperty(`--my`,a?`${i*.28}px`:`0px`)}})})}(),x(s(`#detail-toggle`),e=>s(`[data-experience]`).classList.toggle(`is-detailed`,e));