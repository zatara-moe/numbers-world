import{l as e,n as t,t as n}from"./planes.CIflWVJr.js";import{t as r}from"./master-reveal.DbakVwLX.js";import{t as i}from"./meanings.LxmVhWzG.js";var a={phys:`lives through doing, action and the concrete`,soul:`lives through feeling, sensitivity and connection`,mind:`lives through thinking, ideas and expression`};function o(e){let t=a[e];return{overall:`Both of you sit on the ${n[e]} plane, which means you meet the world the same way: each of you ${t}. That tends to feel like instant recognition, a sense of speaking the same language without translating. The catch is the shared blind spot. What neither of you naturally does, neither of you covers, so the gap in the pairing is the same as the gap in each of you.`,love:`In love, shared-plane pairs often feel understood in a way that is rare and easy. You want similar things in similar registers. The work is making sure the thing you both under-tend does not quietly go missing from the relationship, since neither of you is wired to notice it first.`,work:`Working together, you move at a compatible pace and value the same kind of contribution, which makes collaboration smooth. The risk is an echo chamber. Two people strong in the same mode can miss what a different mode would have caught, so this pairing benefits from a third perspective on the things you both skip.`,friendship:`As friends, this is the easy, low-translation bond, the person who gets it without explanation. It runs deep on shared wavelength. It grows most when one of you occasionally stretches into the modes neither of you defaults to, so the friendship does not only ever confirm what you both already are.`}}function s(e,t){return{overall:`One of you sits on the ${n[e]} plane and the other on the ${n[t]} plane. One ${a[e]}; the other ${a[t]}. This is a complementary pairing, and complementary means both things at once: you cover each other's gaps, and you sometimes genuinely puzzle each other. The friction is real, and so is the reach. What comes naturally to one is the growth edge for the other.`,love:`In love, cross-plane pairs bring each other into rooms they would not enter alone. The attraction is often exactly the difference. The strain shows up in the small daily register, where what feels obvious to one reads as neglect or pressure to the other. It lasts when both stop treating their own plane as the correct one.`,work:`Working together, you cover more ground than a matched pair, because between you the doing, the feeling, and the thinking are better represented. The tax is translation. You will have to explain things to each other that you would never have to explain to someone on your own plane. When that translation is treated as the work rather than a nuisance, this pairing is strong.`,friendship:`As friends, this is the bond that broadens you. Your friend is fluent in a mode you are not, and time with them rubs some of it off. It asks a little more patience than a same-plane friendship, since you are not starting from the same defaults. What you get back is a genuinely wider view.`}}function c(n,r){let i=t[e(n)],a=t[e(r)],c=i===a;return{planeA:i,planeB:a,samePlane:c,...c?o(i):s(i,a)}}var l=[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],u=[{key:`love`,label:`Love`},{key:`work`,label:`Work`},{key:`friendship`,label:`Friendship`}];function d(e,t){return`
    <div class="cm-person">
      <span class="cm-person-lab">${e}</span>
      <div class="cm-inputs">
        <select id="cm-month-${t}" aria-label="${e} month">
          ${l.map((e,t)=>`<option value="${t+1}">${e}</option>`).join(``)}
        </select>
        <input id="cm-day-${t}" type="number" min="1" max="31" placeholder="Day" aria-label="${e} day" />
        <input id="cm-year-${t}" type="number" min="1900" max="2025" placeholder="Year" aria-label="${e} year" />
      </div>
    </div>`}var f=class extends HTMLElement{connectedCallback(){this.innerHTML=`
      <div class="cm">
        <form class="cm-form" id="cm-form">
          ${d(`First person`,1)}
          ${d(`Second person`,2)}
          <button type="submit" class="cm-go">Read the pairing</button>
        </form>
        <div class="cm-result" id="cm-result" hidden></div>
      </div>`;let e=this.querySelector(`#cm-form`),t=this.querySelector(`#cm-result`);e.addEventListener(`submit`,e=>{e.preventDefault();let n=e=>parseInt(this.querySelector(e).value,10),r=n(`#cm-month-1`),i=n(`#cm-day-1`),a=n(`#cm-year-1`),o=n(`#cm-month-2`),s=n(`#cm-day-2`),c=n(`#cm-year-2`);if(!i||!a||!s||!c){t.hidden=!1,t.innerHTML=`<p class="cm-error">Enter both full birth dates.</p>`;return}this.render(t,r,i,a,o,s,c)})}render(a,o,s,l,d,f,p){let m=r(o,s,l).lifePath,h=r(d,f,p).lifePath,g=c(m,h),_=i(m),v=i(h),y=t[e(m)],b=t[e(h)],x=g.samePlane?`Same plane`:`Complementary planes`;a.hidden=!1,a.innerHTML=`
      <div class="cm-pair">
        <div class="cm-num-card">
          <span class="cm-num num-hero" data-plane="${y}">${m}</span>
          <span class="cm-num-name">${_.title}</span>
          <span class="cm-num-plane">${n[y]} plane</span>
        </div>
        <span class="cm-rel ${g.samePlane?`cm-same`:`cm-cross`}">${x}</span>
        <div class="cm-num-card">
          <span class="cm-num num-hero" data-plane="${b}">${h}</span>
          <span class="cm-num-name">${v.title}</span>
          <span class="cm-num-plane">${n[b]} plane</span>
        </div>
      </div>

      <p class="cm-overall">${g.overall}</p>

      <div class="cm-tabs" role="tablist">
        ${u.map((e,t)=>`<button class="cm-tab ${t===0?`active`:``}" data-ctx="${e.key}" role="tab">${e.label}</button>`).join(``)}
      </div>
      <div class="cm-context" id="cm-context">${g.love}</div>

      <p class="cm-note">This is a reading of how two natures tend to meet, not a score and not a verdict. No pairing is decided by numbers. People are not their Life Paths.</p>

      <div class="cm-doors">
        <a href="/life-path/${m}/" class="cm-door">Read Life Path ${m} &rarr;</a>
        <a href="/life-path/${h}/" class="cm-door">Read Life Path ${h} &rarr;</a>
      </div>`,a.querySelectorAll(`[data-plane]`).forEach(e=>{let t=e.dataset.plane;e.style.color=`var(--plane-${t===`phys`?`physical`:t})`});let S=a.querySelector(`#cm-context`),C=Array.from(a.querySelectorAll(`.cm-tab`));C.forEach(e=>e.addEventListener(`click`,()=>{let t=e.dataset.ctx;S.textContent=g[t],C.forEach(t=>t.classList.toggle(`active`,t===e))})),a.scrollIntoView({behavior:`smooth`,block:`nearest`})}};customElements.define(`compat-tool`,f);