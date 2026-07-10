import{l as e,n as t}from"./planes.CIflWVJr.js";import{i as n,n as r,r as i,t as a}from"./cycles.3cRflgf9.js";var o=[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],s={1:`a day that tends to favour starting, initiative, the first move.`,2:`a day that tends to favour patience, cooperation, and letting things settle.`,3:`a day that tends to favour expression, connection, and lighter creative work.`,4:`a day that tends to favour focus, structure, and steady practical work.`,5:`a day that tends to favour change, movement, and staying open to the unexpected.`,6:`a day that tends to favour home, care, and tending the people close to you.`,7:`a day that tends to favour reflection, depth, and time on your own.`,8:`a day that tends to favour capability, decisions, and matters of work and worth.`,9:`a day that tends to favour finishing, releasing, and the wider view.`},c=class extends HTMLElement{connectedCallback(){let c=new Date,l=i(c),u=n(c.getFullYear()),d=`${o[c.getMonth()]} ${c.getDate()}, ${c.getFullYear()}`;this.innerHTML=`
      <div class="td">
        <div class="td-universal">
          <span class="td-lab">Today, ${d}</span>
          <div class="td-big">
            <span class="td-num num-hero" data-plane="${t[e(l)]}">${l}</span>
            <div class="td-big-text">
              <span class="td-big-name">Universal Day ${l}</span>
              <p class="td-big-gloss">${s[l]||``}</p>
            </div>
          </div>
          <p class="td-universal-note">
            The Universal Day is the same number for everyone, everywhere. It comes
            from today's full date reduced to a single digit. This year's Universal
            Year is ${u}, the longer background tone underneath it.
          </p>
        </div>

        <div class="td-personal">
          <p class="td-personal-lab">Want your own day inside it?</p>
          <form class="td-form" id="td-form">
            <div class="td-inputs">
              <select id="td-month" aria-label="Birth month">
                ${o.map((e,t)=>`<option value="${t+1}">${e}</option>`).join(``)}
              </select>
              <input id="td-day" type="number" min="1" max="31" placeholder="Day" aria-label="Birth day" />
              <button type="submit" class="td-go">Show my day</button>
            </div>
          </form>
          <div class="td-result" id="td-result" hidden></div>
        </div>
      </div>`;let f=this;f.querySelector(`[data-plane]`)&&(f.querySelector(`[data-plane]`).style.color=`var(--plane-${t[e(l)]===`phys`?`physical`:t[e(l)]})`);let p=f.querySelector(`#td-form`),m=f.querySelector(`#td-result`);p.addEventListener(`submit`,n=>{n.preventDefault();let i=parseInt(f.querySelector(`#td-month`).value,10),o=parseInt(f.querySelector(`#td-day`).value,10);if(!o||o<1||o>31){m.hidden=!1,m.innerHTML=`<p class="td-error">Enter a valid birth day.</p>`;return}let c=a(i,o,new Date),l=r(i,o);m.hidden=!1,m.innerHTML=`
        <div class="td-personal-result">
          <span class="td-pnum num-hero" data-plane="${t[e(c)]}">${c}</span>
          <div>
            <span class="td-pname">Your Personal Day is ${c}</span>
            <p class="td-pgloss">For you today, this reads as ${s[c]||`a day of its own texture.`}</p>
            <p class="td-pnote">Your Personal Year is ${l}, your own current thread inside the ${u} everyone shares.</p>
          </div>
        </div>`;let d=m.querySelector(`[data-plane]`);d&&(d.style.color=`var(--plane-${t[e(c)]===`phys`?`physical`:t[e(c)]})`)})}};customElements.define(`today-tool`,c);