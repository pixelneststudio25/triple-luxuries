import{LIVE}from'./data.js';import{storyDefault}from'./story-default.js';import{esc,img}from'./card.js';
const s={...storyDefault,...LIVE?.st},out=document.getElementById('story'),pic=(u,alt)=>`<div class="ph">${u?`<img src="${esc(img(u,700))}" alt="${esc(alt)}" loading="lazy">`:''}</div>`;
out.innerHTML=`<p class="st__open">${esc(s.opening)}</p><div class="st__three">${s.sisters.map(x=>`<article>${pic(x.photo,x.name)}<h2>${esc(x.name)}</h2><p>${esc(x.bio)}</p></article>`).join('')}</div>
<section class="st__text"><h2>How it began</h2><p>${esc(s.began)}</p></section>
<blockquote class="st__verse">A threefold cord is not quickly broken.<cite>Ecclesiastes 4:12, KJV</cite></blockquote><p class="st__text">${esc(s.meaning)}</p>
${s.gallery.length?`<section><h2>From our hands</h2><div class="st__gal">${s.gallery.map(g=>`<figure>${pic(g.url,g.caption||'From our gallery')}${g.caption?`<figcaption>${esc(g.caption)}</figcaption>`:''}</figure>`).join('')}</div></section>`:''}
<p class="st__end"><a class="btn" href="/shop">Browse the rooms</a></p>`;
