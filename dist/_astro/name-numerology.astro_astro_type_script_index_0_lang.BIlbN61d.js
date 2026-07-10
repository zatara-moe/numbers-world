import{l as e,n as t,u as n}from"./planes.CIflWVJr.js";import{t as r}from"./meanings.LxmVhWzG.js";var i={A:1,B:2,C:3,D:4,E:5,F:6,G:7,H:8,I:9,J:1,K:2,L:3,M:4,N:5,O:6,P:7,Q:8,R:9,S:1,T:2,U:3,V:4,W:5,X:6,Y:7,Z:8},a=new Set([`A`,`E`,`I`,`O`,`U`]),o=[`JR.`,`JR`,`SR.`,`SR`,`IV`,`III`,`II`],s=[`DR.`,`DR`,`MRS.`,`MRS`,`MR.`,`MR`,`MS.`,`MS`];function c(e){let t=e.toUpperCase().normalize(`NFD`).replace(/[\u0300-\u036f]/g,``);for(let e of o)t=t.replace(RegExp(`[,\\s]+${e.replace(`.`,`\\.`)}$`),``);for(let e of o)t=t.replace(RegExp(`\\s+${e.replace(`.`,`\\.`)}\\s*$`),``);for(let e of s)t=t.replace(RegExp(`^${e.replace(`.`,`\\.`)}[\\s,]+`),``);return t.replace(/[-']/g,``).replace(/[^A-Z ]/g,``).replace(/\s+/g,` `).trim()}function l(e,t){return e===`Y`?t:a.has(e)}function u(e,t,n){let r=0;for(let a of e)t===`vowels`&&!l(a,n)||t===`consonants`&&l(a,n)||(r+=i[a]||0);return r}function d(e,t,r){let i=e.map(e=>u(e,t,r)).filter(e=>e>0).map(e=>n(e));return i.length?n(i.reduce((e,t)=>e+t,0)):null}function f(e,t=!1){let n=c(e),r=n.split(` `).filter(Boolean);return{expression:d(r,`all`,t),soulUrge:d(r,`vowels`,t),personality:d(r,`consonants`,t),normalized:n}}function p(e,t=!1){return c(e).replace(/ /g,``).split(``).map(e=>({ch:e,value:i[e]||0,vowel:l(e,t)}))}var m=[{key:`expression`,label:`Expression`,alt:`Destiny number`,from:`every letter of your full name`,gloss:`the overall shape of how you meet the world, your natural range of talents and tendencies.`},{key:`soulUrge`,label:`Soul Urge`,alt:`Heart's Desire`,from:`the vowels only`,gloss:`what you want underneath the doing, the quiet motivation the tradition reads in the vowels.`},{key:`personality`,label:`Personality`,alt:`the outer self`,from:`the consonants only`,gloss:`the version of you people meet first, before they know the rest.`}],h=class extends HTMLElement{connectedCallback(){this.innerHTML=`
      <div class="nm">
        <form class="nm-form" id="nm-form">
          <label class="nm-label" for="nm-input">Your full birth name</label>
          <p class="nm-hint">The name on your birth certificate is the one the tradition uses. You can try any name to see how it reads.</p>
          <div class="nm-inputs">
            <input id="nm-input" type="text" placeholder="e.g. Ada Lovelace" autocomplete="off" />
            <button type="submit" class="nm-go">Read the name</button>
          </div>
          <label class="nm-yopt">
            <input type="checkbox" id="nm-y" />
            <span>Treat Y as a vowel (some traditions do)</span>
          </label>
        </form>
        <div class="nm-result" id="nm-result" hidden></div>
      </div>`;let e=this.querySelector(`#nm-form`),t=this.querySelector(`#nm-result`);e.addEventListener(`submit`,e=>{e.preventDefault();let n=this.querySelector(`#nm-input`).value,r=this.querySelector(`#nm-y`).checked;if(!n.trim()){t.hidden=!1,t.innerHTML=`<p class="nm-error">Enter a name to read.</p>`;return}this.render(t,n,r)})}render(n,i,a){let o=f(i,a),s=p(i,a);if(!o.expression){n.hidden=!1,n.innerHTML=`<p class="nm-error">That name has no letters to read. Try letters A to Z.</p>`;return}let c=s.map(e=>`<span class="nm-letter ${e.vowel?`nm-vowel`:`nm-cons`}">
            <span class="nm-ch">${e.ch.toUpperCase()}</span>
            <span class="nm-val">${e.value}</span>
          </span>`).join(``),l=m.map(n=>{let i=o[n.key];if(!i)return``;let a=r(i),s=t[e(i)];return`
        <div class="nm-card">
          <div class="nm-card-head">
            <span class="nm-card-lab">${n.label}</span>
            <span class="nm-card-alt">${n.alt}</span>
          </div>
          <span class="nm-card-num num-hero" data-plane="${s}">${i}</span>
          <span class="nm-card-name">${a.title}</span>
          <p class="nm-card-gloss">${n.gloss}</p>
          <p class="nm-card-from">From ${n.from}.</p>
        </div>`}).join(``);n.hidden=!1,n.innerHTML=`
      <div class="nm-strip-wrap">
        <span class="nm-strip-lab">The letters, and the values the tradition assigns them</span>
        <div class="nm-strip">${c}</div>
        <p class="nm-strip-key"><span class="nm-key-vowel">Vowels</span> feed the Soul Urge, <span class="nm-key-cons">consonants</span> feed the Personality, all of them together feed the Expression.</p>
      </div>
      <div class="nm-cards">${l}</div>
      <details class="nm-math">
        <summary>How the numbers are built</summary>
        <div class="nm-math-body">
          <p>Each letter is given a value from 1 to 9 using the Pythagorean table (A is 1, B is 2, on through I is 9, then J starts again at 1). The values are added and reduced to a single number, with master numbers 11 and 22 kept rather than reduced.</p>
          <p>The <strong>Expression</strong> uses every letter. The <strong>Soul Urge</strong> uses only the vowels. The <strong>Personality</strong> uses only the consonants. Together they are read as three angles on the same name.</p>
          <p class="nm-math-note">The Pythagorean letter table is the modern Western standard. The older Chaldean system assigns some letters differently, which is why name readings can vary between sources. We show the Pythagorean values here.</p>
        </div>
      </details>
      <div class="nm-doors">
        <a href="/" class="nm-door">Calculate your Life Path from your birth date &rarr;</a>
        <a href="/methodology/" class="nm-door nm-door-quiet">Where these values come from &rarr;</a>
      </div>`,n.querySelectorAll(`[data-plane]`).forEach(e=>{let t=e.dataset.plane;e.style.color=`var(--plane-${t===`phys`?`physical`:t})`}),n.scrollIntoView({behavior:`smooth`,block:`nearest`})}};customElements.define(`name-tool`,h);