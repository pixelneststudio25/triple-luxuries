import{products,rooms,failed}from'./data.js';import{card,reveal}from'./card.js';import{Modal}from'./ui.js';
const $=s=>document.querySelector(s),seg=location.pathname.split('/').filter(Boolean).pop(),q=new URLSearchParams(location.search);
const room=rooms[seg]?seg:(rooms[q.get('room')]?q.get('room'):null),PAGE=24;
const base=room?products.filter(p=>p.room===room):products;let f={category:null,colour:null},sort='featured',shown=PAGE;
$('#title').textContent=room?rooms[room].name:'All pieces';$('#tag').textContent=room?rooms[room].tag:'Every room, one house';document.title=$('#title').textContent+' | Triple Luxuries';
$('#tabs').innerHTML=[['/shop','All',!room],...Object.entries(rooms).map(([k,v])=>['/shop/'+k,v.name,room===k])].map(([u,n,on])=>`<a class="link" href="${u}"${on?' aria-current="page"':''}>${n}</a>`).join('');
const uniq=k=>[...new Set(base.flatMap(p=>k==='colour'?p.colours.map(c=>c.name):[p[k]]))],L={category:'Category',colour:'Colour'};
const chips=k=>uniq(k).length>1?`<div class="chips" role="group" aria-label="${L[k]}">${uniq(k).map(v=>`<button class="chip" data-k="${k}" data-v="${v}" aria-pressed="false">${v}</button>`).join('')}</div>`:'';
$('#filters').innerHTML=chips('category')+'<span class="sep"></span>'+chips('colour');$('#filters').classList.add('fade');
const list=()=>[...base.filter(p=>(!f.category||p.category===f.category)&&(!f.colour||p.colours.some(c=>c.name===f.colour)))].sort((a,b)=>sort==='low'?a.price-b.price:sort==='high'?b.price-a.price:sort==='new'?String(b.createdAt||'').localeCompare(String(a.createdAt||'')):(b.featured||0)-(a.featured||0));
const fb=$('#filterBtn'),pills=$('#pills'),out=$('#grid');
// Mobile: one Filter and sort button opens the shared bottom sheet (live count, Clear, removable pills)
const sheet=`${['category','colour'].map(k=>uniq(k).length>1?`<section class="fgrp"><h3>${L[k]}</h3>${chips(k)}</section>`:'').join('')}<section class="fgrp"><h3>Sort</h3><div class="chips">${[['featured','Featured'],['new','New'],['low','Price: low to high'],['high','Price: high to low']].map(([v,n])=>`<button class="chip" data-s="${v}" aria-pressed="false">${n}</button>`).join('')}</div></section>`;
const foot='<button class="btn btn--ghost" data-clear>Clear</button><button class="btn" id="fcount" data-modal-close></button>';
fb.addEventListener('click',()=>{Modal.open({title:'Filter and sort',html:sheet,footer:foot,variant:'sheet'});sync()});
function sync(){document.querySelectorAll('.chip[data-k]').forEach(c=>c.setAttribute('aria-pressed',f[c.dataset.k]===c.dataset.v));document.querySelectorAll('.chip[data-s]').forEach(c=>c.setAttribute('aria-pressed',c.dataset.s===sort));
  const n=Object.values(f).filter(Boolean).length;fb.textContent='Filter and sort'+(n?` (${n})`:'');const fc=$('#fcount');if(fc)fc.textContent=`Show ${list().length} pieces`;
  pills.innerHTML=Object.entries(f).filter(([,v])=>v).map(([k,v])=>`<button class="pill" data-clear-k="${k}" aria-label="Remove ${v}">${v} &times;</button>`).join('')}
function draw(){sync();const l=list();out.style.opacity=0;setTimeout(()=>{out.innerHTML=l.slice(0,shown).map(card).join('')||`<div class="empty"><p>${failed?'We could not load the pieces. Check your connection and refresh.':'Nothing here matches. Try another filter.'}</p><button class="btn btn--ghost" data-clear>Clear filters</button></div>`;$('#more').hidden=l.length<=shown;out.style.opacity=1;reveal(out)},150)}
document.addEventListener('click',e=>{const c=e.target.closest('.chip[data-k]'),s=e.target.closest('.chip[data-s]'),k=e.target.closest('[data-clear-k]');
  if(c){f[c.dataset.k]=f[c.dataset.k]===c.dataset.v?null:c.dataset.v;shown=PAGE;draw()}else if(s){const sel=$('#sort');sel.selectedIndex=[...sel.options].findIndex(o=>o.value===s.dataset.s);sel.dispatchEvent(new Event('change',{bubbles:true}))}
  else if(e.target.closest('[data-clear]')){f={category:null,colour:null};shown=PAGE;draw()}else if(k){f[k.dataset.clearK]=null;draw()}});
$('#sort').addEventListener('change',e=>{sort=e.target.value;draw()});$('#more').addEventListener('click',()=>{shown+=PAGE;draw()});
out.style.transition='opacity 150ms';draw();

{const t=$('#tabs');if(t&&!matchMedia('(prefers-reduced-motion: reduce)').matches){let dir=1,x=0,wait=90,stopped=false;
  ['pointerdown','touchstart','wheel','focusin'].forEach(e=>t.addEventListener(e,()=>stopped=true,{passive:true}));
  const step=()=>{if(stopped)return;const max=t.scrollWidth-t.clientWidth;if(max>4){if(wait>0)wait--;else{x+=dir*.4;t.scrollLeft=x;if(x>=max||x<=0){x=Math.max(0,Math.min(max,x));dir=-dir;wait=90}}}requestAnimationFrame(step)};
  const on=t.querySelector('[aria-current]');if(on&&on.offsetLeft+on.offsetWidth>t.offsetLeft+t.clientWidth)t.scrollLeft=x=on.offsetLeft;requestAnimationFrame(step)}}
