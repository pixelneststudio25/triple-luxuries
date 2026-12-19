import{products,rooms}from'./data.js';import{card,reveal}from'./card.js';
const $=s=>document.querySelector(s),seg=location.pathname.split('/').filter(Boolean).pop(),q=new URLSearchParams(location.search);
const room=rooms[seg]?seg:(rooms[q.get('room')]?q.get('room'):null),PAGE=24;
const base=room?products.filter(p=>p.room===room):products;let f={category:null,colour:null},sort='featured',shown=PAGE;
$('#title').textContent=room?rooms[room].name:'All pieces';$('#tag').textContent=room?rooms[room].tag:'Every room, one house';document.title=$('#title').textContent+' | Triple Luxuries';
$('#tabs').innerHTML=[['/shop','All',!room],...Object.entries(rooms).map(([k,v])=>['/shop/'+k,v.name,room===k])].map(([u,n,on])=>`<a class="link" href="${u}"${on?' aria-current="page"':''}>${n}</a>`).join('');
const uniq=k=>[...new Set(base.map(p=>p[k]))],L={category:'Category',colour:'Colour'};
const chips=k=>uniq(k).length>1?`<div class="chips" role="group" aria-label="${L[k]}">${uniq(k).map(v=>`<button class="chip" data-k="${k}" data-v="${v}" aria-pressed="false">${v}</button>`).join('')}</div>`:'';
$('#filters').innerHTML=chips('category')+'<span class="sep"></span>'+chips('colour');$('#filters').classList.add('fade');
const list=()=>[...base.filter(p=>(!f.category||p.category===f.category)&&(!f.colour||p.colour===f.colour))].sort((a,b)=>sort==='low'?a.price-b.price:sort==='high'?b.price-a.price:sort==='new'?b.id.localeCompare(a.id,0,{numeric:true}):(b.featured||0)-(a.featured||0));
// Mobile: one Filter and sort button, bottom sheet with live count, removable pills
const fs=document.createElement('div');fs.className='fs';fs.setAttribute('role','dialog');fs.setAttribute('aria-modal','true');fs.setAttribute('aria-label','Filter and sort');
fs.innerHTML=`<div class="fs__bg" data-x></div><div class="fs__panel"><h2 style="font-size:24px;margin:0">Filter and sort</h2>${['category','colour'].map(k=>uniq(k).length>1?`<div><h3>${L[k]}</h3>${chips(k)}</div>`:'').join('')}<div><h3>Sort</h3><div class="chips">${[['featured','Featured'],['new','New'],['low','Price: low to high'],['high','Price: high to low']].map(([v,n])=>`<button class="chip" data-s="${v}" aria-pressed="${v==='featured'}">${n}</button>`).join('')}</div></div><div class="fs__foot"><button class="btn btn--ghost" data-clear>Clear</button><button class="btn" data-x id="fcount"></button></div></div>`;document.body.append(fs);
const fb=$('#filterBtn'),pills=$('#pills'),out=$('#grid');
const open=()=>{fs.classList.add('is-open');document.body.classList.add('lock');fs.querySelector('.chip').focus()},shut=()=>{fs.classList.remove('is-open');document.body.classList.remove('lock');fb.focus()};
fb.addEventListener('click',open);addEventListener('keydown',e=>e.key==='Escape'&&fs.classList.contains('is-open')&&shut());
function sync(){document.querySelectorAll('.chip[data-k]').forEach(c=>c.setAttribute('aria-pressed',f[c.dataset.k]===c.dataset.v));document.querySelectorAll('.chip[data-s]').forEach(c=>c.setAttribute('aria-pressed',c.dataset.s===sort));
  const n=Object.values(f).filter(Boolean).length;fb.textContent='Filter and sort'+(n?` (${n})`:'');$('#fcount').textContent=`Show ${list().length} pieces`;
  pills.innerHTML=Object.entries(f).filter(([,v])=>v).map(([k,v])=>`<button class="pill" data-clear-k="${k}" aria-label="Remove ${v}">${v} &times;</button>`).join('')}
function draw(){sync();const l=list();out.style.opacity=0;setTimeout(()=>{out.innerHTML=l.slice(0,shown).map(card).join('')||`<div class="empty"><p>Nothing here matches. Try another filter.</p><button class="btn btn--ghost" data-clear>Clear filters</button></div>`;$('#more').hidden=l.length<=shown;out.style.opacity=1;reveal(out)},150)}
document.addEventListener('click',e=>{const c=e.target.closest('.chip[data-k]'),s=e.target.closest('.chip[data-s]');
  if(c){f[c.dataset.k]=f[c.dataset.k]===c.dataset.v?null:c.dataset.v;shown=PAGE;draw()}else if(s){sort=s.dataset.s;draw()}
  else if(e.target.closest('[data-clear]')){f={category:null,colour:null};shown=PAGE;draw()}else if(e.target.closest('[data-clear-k]')){f[e.target.closest('[data-clear-k]').dataset.clearK]=null;draw()}
  else if(e.target.closest('[data-x]'))shut()});
$('#sort').addEventListener('change',e=>{sort=e.target.value;draw()});$('#more').addEventListener('click',()=>{shown+=PAGE;draw()});
out.style.transition='opacity 150ms';draw();
