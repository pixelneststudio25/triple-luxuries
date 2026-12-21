import{waLink}from'./wa.js';import{Modal}from'./ui.js';
const dbtn=document.getElementById('dbtn'),hidden=document.querySelector('[name=date]'),iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
dbtn?.addEventListener('click',()=>{const today=new Date();today.setHours(0,0,0,0);let view=new Date(hidden.value?hidden.value+'T12:00':today);view.setDate(1);
  const m=Modal.open({title:'When do you need it?',html:'<div class="cal"></div>'}),box=m.el.querySelector('.cal');
  const draw=()=>{const y=view.getFullYear(),mo=view.getMonth(),n=new Date(y,mo+1,0).getDate(),first=(new Date(y,mo,1).getDay()+6)%7;
    box.innerHTML=`<header><button type="button" data-m="-1" aria-label="Previous month"${view<=today?' disabled':''}>&#8249;</button><b>${view.toLocaleDateString('en-GB',{month:'long',year:'numeric'})}</b><button type="button" data-m="1" aria-label="Next month">&#8250;</button></header><div>${['Mo','Tu','We','Th','Fr','Sa','Su'].map(d=>`<small>${d}</small>`).join('')}${'<span></span>'.repeat(first)}${[...Array(n)].map((_,i)=>{const d=new Date(y,mo,i+1),v=iso(d);return`<button type="button" data-d="${v}" aria-pressed="${v===hidden.value}"${d<today?' disabled':''}>${i+1}</button>`}).join('')}</div>`};
  box.addEventListener('click',e=>{const a=e.target.closest('[data-m]'),d=e.target.closest('[data-d]');if(a){view.setMonth(view.getMonth()+ +a.dataset.m);draw()}
    if(d){hidden.value=d.dataset.d;dbtn.querySelector('b').textContent=new Date(d.dataset.d+'T12:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'long'});m.close()}});draw()});
document.getElementById('custom').addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.target),v=k=>String(d.get(k)||'').trim();
  const date=v('date')?new Date(v('date')+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}):'';
  const text=['Hello Triple Luxuries, I would like a custom order.',`Name: ${v('name')}`,`I would like: ${v('what')}`,v('colours')&&`Colours: ${v('colours')}`,v('occasion')&&`Occasion: ${v('occasion')}`,date&&`Needed by: ${date}`].filter(Boolean).join('\n');
  location.href=waLink(text)});
