import{t as e}from"./meanings.LxmVhWzG.js";import{n as t,t as n}from"./facets.B9WLXGhx.js";var r={mind:{stroke:`var(--plane-mind)`,tx:`var(--mind-tx)`,bg:`var(--mind-bg)`},soul:{stroke:`var(--plane-soul)`,tx:`var(--soul-tx)`,bg:`var(--soul-bg)`},phys:{stroke:`var(--plane-physical)`,tx:`var(--phys-tx)`,bg:`var(--phys-bg)`}},i={mind:`Mind`,soul:`Soul`,phys:`Physical`},a=[{key:`mind`,label:n.mind.label,question:n.mind.verb,plane:`mind`},{key:`phys`,label:n.phys.label,question:n.phys.verb,plane:`phys`},{key:`soul`,label:n.soul.label,question:n.soul.verb,plane:`soul`}],o={mind:`mind`,phys:`phys`,soul:`soul`},s=class extends HTMLElement{connectedCallback(){let n=parseInt(this.dataset.number||`0`,10);if(!n)return;let s=this.dataset.dominant||null,c=t(n),l=e(n),u=s?o[s]:`mind`;this.innerHTML=`
      <div class="tl">
        <div class="tl-eyebrow">Your ${l.title.replace(/^The /,``)} number, three ways</div>
        <h3 class="tl-h">The same number reads differently by plane</h3>
        <p class="tl-sub">Numerology sorts energy into three planes \u2014 Mind, Soul, and Physical. Most people lean toward one. Read your ${n} through each lens and notice which lands.</p>
        <div class="tl-tabs" role="tablist">
          ${a.map(e=>{let t=r[e.plane];return`<button class="tl-tab" role="tab" data-key="${e.key}" data-plane="${e.plane}"
              style="--tab-c:${t.stroke};--tab-tx:${t.tx}">
              <span class="tl-tab-lens">${e.label}</span>
              <span class="tl-tab-q">${e.question}</span>
            </button>`}).join(``)}
        </div>
        <div class="tl-panel" id="tl-panel">
          <p class="tl-lead" id="tl-lead"></p>
          <p class="tl-body" id="tl-body"></p>
        </div>
        ${s?`<p class="tl-note" id="tl-note"></p>`:``}
      </div>`;let d=this.querySelector(`#tl-panel`),f=this.querySelector(`#tl-lead`),p=this.querySelector(`#tl-body`),m=this.querySelector(`#tl-note`),h=Array.from(this.querySelectorAll(`.tl-tab`)),g=e=>{let t=r[a.find(t=>t.key===e).plane],n=c[e];f.textContent=n.lead,p.textContent=n.body,d.style.borderLeftColor=t.stroke,d.style.background=t.bg,h.forEach(t=>{let n=t.dataset.key===e;t.classList.toggle(`active`,n),t.style.borderColor=n?t.style.getPropertyValue(`--tab-c`)||`var(--border-strong)`:`var(--border)`,t.setAttribute(`aria-selected`,n?`true`:`false`)})};if(s&&m){let e=a.find(e=>e.plane===s);m.innerHTML=`<span class="tl-note-mark">\u25C6</span><span>Your chart leans ${i[s]} \u2014 so the <strong>${e.label}</strong> lens is the one that likely fits you. Not a guess from what you tapped; it is in your numbers.</span>`}h.forEach(e=>e.addEventListener(`click`,()=>g(e.dataset.key))),g(u)}};customElements.define(`three-lens`,s);