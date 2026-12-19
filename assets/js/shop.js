import{products,rooms}from'./data.js';import{card,reveal}from'./card.js';
const $=s=>document.querySelector(s),seg=location.pathname.split('/').filter(Boolean).pop(),q=new URLSearchParams(location.search);
const room=rooms[seg]?seg:q.get('room')&&rooms[q.get('room')]?q.get('room'):null,PAGE=24;
const base=room?products.filter(p=>p.room===room):products;let f={cat:null,col:null},sort='featured',shown=PAGE;
$('#title').textContent=room?rooms[room].name:'All pieces';$('#tag').textContent=room?rooms[room].tag:'Every room, one house';
document.title=($('#title').textContent)+' | Triple Luxuries';
const uniq=k=>[...new Set(base.map(p=>p[k]))];
const chips=(k,label)=>uniq(k).length>1?`<div class="chips" role="group" aria-label="${label}">${uniq(k).map(v=>`<button class="chip" data-k="${k}" data-v="${v}" aria-pressed="false">${v}</button>`).join('')}</div>`:'';
$('#filters').innerHTML=chips('category','Category')+chips('colour','Colour');
const out=$('#grid');
function draw(){let l=base.filter(p=>(!f.category||p.category===f.category)&&(!f.colour||p.colour===f.colour));
  l=[...l].sort((a,b)=>sort==='low'?a.price-b.price:sort==='high'?b.price-a.price:sort==='new'?b.id.localeCompare(a.id,0,{numeric:true}):(b.featured||0)-(a.featured||0));
  out.style.opacity=0;setTimeout(()=>{out.innerHTML=l.slice(0,shown).map(card).join('')||`<div class="empty"><p>Nothing here matches. Try another filter.</p><button class="btn btn--ghost" id="clr">Clear filters</button></div>`;
    $('#more').hidden=l.length<=shown;out.style.opacity=1;reveal(out);$('#clr')?.addEventListener('click',()=>{f={};shown=PAGE;document.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed',false));draw()})},150)}
$('#filters').addEventListener('click',e=>{const c=e.target.closest('.chip');if(!c)return;const on=c.getAttribute('aria-pressed')!=='true';
  c.parentNode.querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed',false));c.setAttribute('aria-pressed',on);f[c.dataset.k]=on?c.dataset.v:null;shown=PAGE;draw()});
$('#sort').addEventListener('change',e=>{sort=e.target.value;draw()});$('#more').addEventListener('click',()=>{shown+=PAGE;draw()});
out.style.transition='opacity 150ms';draw();
