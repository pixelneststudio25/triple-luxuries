import{naira}from'./settings.js';
export const card=(p,i=0)=>`<a class="card${p.status==='sold-out'?' is-out':''}" href="/product/${p.slug}" data-cursor="view" data-reveal style="--i:${i%6}">
<div class="ph card__img" style="--tint:${p.hex}"><span class="b"></span>${p.status==='sold-out'?'<em class="flag">Sold out</em>':''}</div>
<h3>${p.name}</h3><p class="price">${naira(p.price)}</p><small class="tag">${p.origin==='handmade'?'Handmade by us':'Curated by us'}</small></a>`;
export const reveal=r=>r.querySelectorAll('[data-reveal]').forEach(el=>requestAnimationFrame(()=>el.classList.add('is-in')));
