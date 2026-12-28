import{LIVE}from'./data.js';
import{storyDefault}from'./story-default.js';
import{esc,img}from'./card.js';
const s={...storyDefault,...LIVE?.st},out=document.getElementById('story');
const pic=(u,alt)=>`<div class="ph">${u?`<img src="${esc(img(u,700))}" alt="${esc(alt)}" loading="lazy">`:''}</div>`;
const step=(file,name)=>`<div class="tl__step"><div class="tl__shot"><img src="/assets/img/${file}.webp" alt="${name} logo" width="480" height="480" loading="lazy"></div><span>${name}</span></div>`;
out.innerHTML=`
<section class="st__hero" data-reveal>${pic(s.home?.[3],'The sisters of Triple Luxuries')}<div><p class="eyebrow">Our story</p><p class="st__open">${esc(s.opening)}</p></div></section>
<div class="st__three">${s.sisters.map((x,i)=>`<article data-reveal style="--i:${i}"><button class="st__sisbtn" aria-expanded="false" aria-label="${esc(x.name)}, show bio">${pic(x.photo,x.name)}<span class="st__sisname" aria-hidden="true">${esc(x.name)}</span><span class="st__sisbio"><b>${esc(x.name)}</b>${esc(x.bio)}</span></button></article>`).join('')}</div>
<section class="st__text" data-reveal><h2>How it began</h2><p>${esc(s.began)}</p>
<div class="tl">
${step('logo-triple-crochet','Triple Crochet')}
${step('logo-shaloms-creations','Shalom&rsquo;s Creations')}
${step('logo-triple-luxuries','Triple Luxuries')}
</div></section>
<blockquote class="st__verse" data-reveal>A threefold cord is not quickly broken.<cite>Ecclesiastes 4:12, KJV</cite></blockquote><p class="st__text" data-reveal>${esc(s.meaning)}</p>
<p class="st__end" data-reveal><a class="btn" href="/shop">Browse the rooms</a></p>`;
document.querySelectorAll('.st__sisbtn').forEach(b=>b.addEventListener('click',()=>{
  const on=b.getAttribute('aria-expanded')==='true';
  document.querySelectorAll('.st__sisbtn[aria-expanded="true"]').forEach(o=>{if(o!==b)o.setAttribute('aria-expanded','false')});
  b.setAttribute('aria-expanded',on?'false':'true');
}));
