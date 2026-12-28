import{naira}from'./settings.js';
import{Icon}from'./icons.js';
import{Picks}from'./picks.js';
import{Modal}from'./ui.js';
export const img=(u,w=600)=>u&&u.includes('/upload/')?u.replace('/upload/',`/upload/c_fill,g_auto,ar_4:5,w_${w},f_auto,q_auto/`):u;
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
export const photo=(p,i=0)=>p.images?.length?`url('${img(p.images[i%p.images.length],1000)}') center/cover`:tint(p.hex,i);

export const madeBy=p=>p.origin!=='handmade'?'Curated by us':({'triple-crochet':'Crocheted by hand','shaloms-creations':'Sewn by hand'})[p.room]||'Handmade by us';

export const card=(p,i=0)=>{
  const out=p.status==='sold-out',cs=p.colours||[];
  const heart=out?'':`<button class="card__heart" data-heart="${p.slug}" aria-label="Save ${esc(p.name)} to My Picks" aria-pressed="${Picks.has('p:'+p.slug)?'true':'false'}">${Icon.heart}</button>`;
  const add=out?'':`<button class="card__add" data-add="${p.slug}" data-colours='${esc(JSON.stringify(cs.map(c=>c.name)))}' aria-label="Add ${esc(p.name)} to My Picks">${Icon.bag}<span>Add</span></button>`;
  return`<div class="card${out?' is-out':''}" style="--i:${i%6}" data-reveal>
<div class="card__media">
<a class="card__link" href="/product/?s=${p.slug}" data-cursor="view" tabindex="-1" aria-hidden="true">
<div class="ph card__img" style="--tint:${p.hex}">${p.images?.[0]?`<img src="${img(p.images[0])}" alt="" loading="lazy">${p.images[1]?`<img class="i2" src="${img(p.images[1])}" alt="" loading="lazy">`:''}`:''}<span class="b"></span>${out?'<em class="flag">Sold out</em>':''}</div>
</a>${heart}${add}</div>
<a class="card__link" href="/product/?s=${p.slug}" data-cursor="view"><h3>${p.name}</h3><p class="price">${naira(p.price)}</p><small class="tag">${madeBy(p)}</small></a></div>`;
};
export const reveal=r=>r.querySelectorAll('[data-reveal]').forEach(el=>requestAnimationFrame(()=>el.classList.add('is-in')));
export const tint=(hex,i=0)=>`linear-gradient(${[160,200,120,250][i%4]}deg,var(--ivory),color-mix(in srgb,${hex} 55%,var(--blush)))${i%2?`,radial-gradient(circle at 30% 25%,rgba(255,255,255,.55),transparent 55%)`:''}`;

// Heart + Add sit outside the product link (siblings in .card__media), so tapping them
// never navigates, and they stay in sync with My Picks everywhere a card shows up.
const syncHearts=()=>document.querySelectorAll('[data-heart]').forEach(b=>b.setAttribute('aria-pressed',Picks.has('p:'+b.dataset.heart)?'true':'false'));
document.addEventListener('picks:change',syncHearts);
document.addEventListener('click',e=>{
  const h=e.target.closest('[data-heart]');
  if(h){e.preventDefault();e.stopPropagation();Picks.toggle('p:'+h.dataset.heart);return}
  const a=e.target.closest('[data-add]');
  if(a){e.preventDefault();e.stopPropagation();
    const cs=JSON.parse(a.dataset.colours||'[]'),slug=a.dataset.add;
    if(cs.length>1){
      const m=Modal.open({title:'Choose a colour',html:`<div class="sws" role="radiogroup" aria-label="Colour">${cs.map(n=>`<button class="chip" data-c="${esc(n)}">${esc(n)}</button>`).join('')}</div>`});
      m.el.addEventListener('click',ev=>{const c=ev.target.closest('[data-c]');if(c){Picks.add('p:'+slug+'|'+c.dataset.c);m.close()}});
    }else Picks.add('p:'+slug+(cs[0]?'|'+cs[0]:''));
  }
});
