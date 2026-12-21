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
