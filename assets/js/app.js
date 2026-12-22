import{products,rooms}from'./data.js';import{card,reveal}from'./card.js';import{naira}from'./settings.js';
const F=document.querySelector('[data-featured]');if(F){F.innerHTML=products.filter(p=>p.featured).slice(0,8).map(card).join('');reveal(F)}
// Search overlay: instant, from the in-memory list
const ov=document.createElement('div');ov.className='search';ov.hidden=true;ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Search');
ov.innerHTML='<div class="wrap"><div class="search__bar"><input type="search" placeholder="Search pieces, colours, rooms" aria-label="Search"><button class="ico" data-x aria-label="Close search">&times;</button></div><ul class="search__list"></ul></div>';document.body.append(ov);
const inp=ov.querySelector('input'),list=ov.querySelector('ul'),btn=document.querySelector('.util .ico[aria-label=Search]');
const show=l=>list.innerHTML=l.length?l.slice(0,8).map(p=>`<li><a href="/product/?s=${p.slug}"><span class="sw" style="background:${p.hex}"></span><span>${p.name}<small>${rooms[p.room].name}</small></span><b>${naira(p.price)}</b></a></li>`).join(''):'<li class="none">No match yet. Try a colour or a room.</li>';
const open=()=>{ov.hidden=false;document.body.classList.add('lock');show(products.filter(p=>p.featured));inp.focus()},close=()=>{ov.hidden=true;document.body.classList.remove('lock');btn.focus()};
btn.addEventListener('click',open);ov.querySelector('[data-x]').addEventListener('click',close);addEventListener('keydown',e=>{if(e.key==='Escape'&&!ov.hidden)close()});
inp.addEventListener('input',()=>{const t=inp.value.trim().toLowerCase();show(t?products.filter(p=>[p.name,...p.colours.map(c=>c.name),p.category,rooms[p.room].name].join(' ').toLowerCase().includes(t)):products.filter(p=>p.featured))});

// Home photos chosen in admin (rooms 1-3, sisters slide)
import{LIVE}from'./data.js';
import{storyDefault}from'./story-default.js';
{const b={...storyDefault.brand,...LIVE?.st?.brand,strands:{...storyDefault.brand.strands,...LIVE?.st?.brand?.strands}};
  const lab=document.querySelector('.brand__label'),head=document.querySelector('.brand__head');
  if(lab)lab.textContent=b.label;if(head)head.textContent=b.heading;
  document.querySelectorAll('[data-strand]').forEach(p=>{const t=b.strands[p.dataset.strand];if(t)p.textContent=t})}
(LIVE?.st?.home||[]).forEach((u,i)=>{if(!u)return;const src=u.replace('/upload/','/upload/c_limit,w_1400,h_1800,f_auto,q_auto/'),v=`url("${src}")`;
  const room=['triple-crochet','shaloms-creations','accessories'][i];
  document.querySelectorAll(room?`.strand[href="/shop/${room}"],.mega .room[href="/shop/${room}"] .ph`:'.strand--none').forEach(el=>{if(el.classList.contains('ph')){el.style.background=`${v} center/cover`;el.textContent=''}else el.style.setProperty('--img',v)});
  const m=document.querySelectorAll('.mslide')[i];if(m){delete m.dataset.img;m.style.setProperty('--img',v)}});
