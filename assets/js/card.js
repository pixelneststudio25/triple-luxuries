import{naira}from'./settings.js';
export const card=(p,i=0)=>`<a class="card${p.status==='sold-out'?' is-out':''}" href="/product/${p.slug}" data-cursor="view" data-reveal style="--i:${i%6}">
<div class="ph card__img" style="--tint:${p.hex}"><span class="b"></span>${p.status==='sold-out'?'<em class="flag">Sold out</em>':''}</div>
<h3>${p.name}</h3><p class="price">${naira(p.price)}</p><small class="tag">${p.origin==='handmade'?'Handmade by us':'Curated by us'}</small></a>`;
export const reveal=r=>r.querySelectorAll('[data-reveal]').forEach(el=>requestAnimationFrame(()=>el.classList.add('is-in')));
export const tint=(hex,i=0)=>`linear-gradient(${[160,200,120,250][i%4]}deg,var(--ivory),color-mix(in srgb,${hex} 55%,var(--blush)))${i%2?`,radial-gradient(circle at 30% 25%,rgba(255,255,255,.55),transparent 55%)`:''}`;
