import{bundles,bundleOf}from'./data.js';import{naira}from'./settings.js';import{photo}from'./card.js';import{settings}from'./settings.js';import{Picks}from'./picks.js';import{waLink}from'./wa.js';import{Icon}from'./icons.js';
const out=document.getElementById('bd');
out.innerHTML=bundles.map(bundleOf).map(b=>`<article class="bd" data-reveal><div class="bd__imgs">${b.its.slice(0,3).map(p=>`<div class="ph" style="background:${photo(p)}"></div>`).join('')}</div>
<div><h2>${b.name}</h2><p>${b.blurb}</p><ul class="bd__list">${b.its.map(p=>`<li><span class="sw" style="background:${p.hex}"></span>${p.name}<span>${naira(p.price)}</span></li>`).join('')}</ul>
<p class="bd__price"><span class="was">${naira(b.orig)}</span> <b>${naira(b.price)}</b> <span class="save">You save ${naira(b.saves)}</span></p>
<div class="acts"><a class="btn" target="_blank" rel="noopener" href="${waLink(`Hello Triple Luxuries, I would like to order ${b.name} bundle (${b.its.map(p=>p.name.replace(' scrunchie','')).join(', ')}), ${naira(b.price)}.\nDelivery to Abuja: ${naira(settings.deliveryFee)}`)}">${Icon.whatsapp}Order on WhatsApp</a><button class="btn btn--ghost" data-b="${b.slug}">${Icon.heart}Save to My Picks</button></div></div></article>`).join('')||'<p>No bundles to show right now.</p>';
out.addEventListener('click',e=>{const b=e.target.closest('[data-b]');if(b)Picks.add('b:'+b.dataset.b)});
requestAnimationFrame(()=>out.querySelectorAll('[data-reveal]').forEach(x=>x.classList.add('is-in')));
