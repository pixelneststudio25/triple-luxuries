import{LIVE}from'./data.js';
import{storyDefault}from'./story-default.js';
import{esc,img}from'./card.js';
import{Modal}from'./ui.js';
const s={...storyDefault,...LIVE?.st},g=s.gallery||[],out=document.getElementById('gallery');
if(!g.length){
  out.innerHTML='<p class="st__text">Photos are on their way \u2014 check back soon.</p>';
}else{
  out.innerHTML=g.map((p,i)=>`<button class="gal__item" data-i="${i}" style="--i:${i%6}" data-reveal aria-label="${esc(p.caption||'Open photo')}"><img src="${esc(img(p.url,500))}" alt="${esc(p.caption||'')}" loading="lazy"></button>`).join('');
  let cur=0,m;
  const show=i=>{
    cur=(i+g.length)%g.length;const p=g[cur],im=m.el.querySelector('.md__body img');
    im.src=img(p.url,1400);im.alt=p.caption||'';
    m.el.querySelector('.gal__cap').textContent=p.caption||'';
  };
  out.addEventListener('click',e=>{
    const b=e.target.closest('[data-i]');if(!b)return;
    cur=+b.dataset.i;
    m=Modal.open({variant:'dialog',html:`<div class="gal__view"><img src="${esc(img(g[cur].url,1400))}" alt="${esc(g[cur].caption||'')}"><p class="gal__cap">${esc(g[cur].caption||'')}</p>${g.length>1?'<div class="gal__nav"><button type="button" data-prev aria-label="Previous photo">&larr;</button><button type="button" data-next aria-label="Next photo">&rarr;</button></div>':''}</div>`});
    m.el.addEventListener('click',ev=>{if(ev.target.closest('[data-prev]'))show(cur-1);if(ev.target.closest('[data-next]'))show(cur+1)});
    m.el.addEventListener('keydown',ev=>{if(ev.key==='ArrowLeft')show(cur-1);if(ev.key==='ArrowRight')show(cur+1)});
  });
}
