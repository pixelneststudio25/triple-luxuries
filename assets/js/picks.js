import{products,bundles,bundleOf,failed}from'./data.js';import{settings,naira}from'./settings.js';import{Modal,toast}from'./ui.js';import{waLink,msgBasket}from'./wa.js';import{photo,esc}from'./card.js';import{Icon}from'./icons.js';
const K='tl-picks';let S={items:[],gift:false,note:''};try{S={...S,...JSON.parse(localStorage.getItem(K))}}catch(_){}
const exists=i=>(i.id.startsWith('b:')?bundles:products).some(x=>x.slug===i.id.slice(2).split('|')[0]);
if(!failed)S.items=S.items.filter(exists);
const save=(quiet)=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(_){}badge();if(!quiet)document.dispatchEvent(new Event('picks:change'))};
const count=()=>S.items.reduce((n,i)=>n+i.q,0);
function badge(pop){document.querySelectorAll('.count').forEach(c=>{c.textContent=count();c.hidden=!count();if(pop){c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop')}})}
function lines(){return S.items.filter(exists).map(i=>{if(i.id.startsWith('b:')){const b=bundleOf(bundles.find(x=>x.slug===i.id.slice(2)));return{id:i.id,name:b.name+' bundle',price:b.price,qty:i.q,p:b.its[0],bundle:1,saves:b.saves,sub:b.its.map(p=>p.name.replace(' scrunchie','')).join(', ')}}
  const[s,colour]=i.id.slice(2).split('|'),p=products.find(x=>x.slug===s);return{id:i.id,slug:p.slug,name:p.name,colour,price:p.price,qty:i.q,p}})}
export const Picks={count,
  has:id=>S.items.some(i=>i.id===id),
  toggle(id){const idx=S.items.findIndex(i=>i.id===id);if(idx>-1){S.items.splice(idx,1);save();toast('Removed from My Picks')}else{S.items.push({id,q:1});save();badge(true);toast('Saved to My Picks')}},
  add(id,q=1){const e=S.items.find(i=>i.id===id);e?e.q=Math.min(20,e.q+q):S.items.push({id,q});save();badge(true);toast('Saved to My Picks')},
  open};
let el,off;
function open(){const m=Modal.open({title:'My Picks',html:'',variant:matchMedia('(max-width:639px)').matches?'sheet':'drawer',onClose:()=>document.removeEventListener('picks:change',draw)});el=m.el;draw();document.addEventListener('picks:change',draw);
  el.addEventListener('click',e=>{const b=e.target.closest('[data-inc],[data-dec],[data-rm]');if(!b)return;const id=(b.closest('[data-id]')).dataset.id,it=S.items.find(i=>i.id===id);
    if(b.hasAttribute('data-rm'))S.items=S.items.filter(i=>i!==it);else it.q=Math.max(1,Math.min(20,it.q+(b.hasAttribute('data-inc')?1:-1)));save()});
  el.addEventListener('change',e=>{if(e.target.id==='pgift'){S.gift=e.target.checked;save()}});
  el.addEventListener('input',e=>{if(e.target.id==='pnote'){S.note=e.target.value;save(true);const a=el.querySelector('#psend');if(a)a.href=waLink(msgBasket(...sum()))}})}
function sum(){const L=lines(),sub=L.reduce((t,l)=>t+l.price*l.qty,0),saved=L.reduce((t,l)=>t+(l.saves||0)*l.qty,0);return[L,S,sub+settings.deliveryFee,saved,sub]}
function draw(){if(!el?.isConnected)return;const body=el.querySelector('.md__body'),[L,,total,saved,sub]=sum();
  if(!L.length){body.innerHTML='<p>Nothing saved yet. Wander through the rooms.</p><p style="margin-top:var(--s4)"><a class="btn btn--ghost" href="/shop">Browse the rooms</a></p>';return}
  body.innerHTML=L.map(l=>`<div class="pl" data-id="${esc(l.id)}"><div class="ph" style="background:${photo(l.p)}"></div><div><b>${l.name}</b>${l.colour?`<div>${esc(l.colour)}</div>`:''}<div class="pl__p">${naira(l.price)}</div><button class="pl__rm" data-rm>Remove</button></div><div class="step" role="group" aria-label="Quantity for ${l.name}"><button data-dec aria-label="Decrease">&minus;</button><output>${l.qty}</output><button data-inc aria-label="Increase">+</button></div></div>`).join('')
  +`<label class="switch" style="margin-top:var(--s3)"><input type="checkbox" id="pgift"${S.gift?' checked':''}><i></i>This is a gift</label>${S.gift?`<textarea id="pnote" class="inp" rows="2" placeholder="Gift note" aria-label="Gift note">${S.note}</textarea>`:''}
  <dl class="sum"><div><dt>Pieces</dt><dd>${naira(sub)}</dd></div>${saved?`<div><dt>Bundle savings included</dt><dd>${naira(saved)}</dd></div>`:''}<div><dt>Delivery in Abuja</dt><dd>${naira(settings.deliveryFee)}</dd></div><div class="tot"><dt>Estimated total</dt><dd>${naira(total)}</dd></div></dl>
  <p class="note">Payment details are confirmed with the sisters in the chat.</p><a class="btn" id="psend" target="_blank" rel="noopener" href="${waLink(msgBasket(L,S,total,saved))}" style="width:100%">${Icon.whatsapp}Send order on WhatsApp</a>`}
document.querySelectorAll('.util .ico[aria-label="My Picks"]').forEach(b=>b.addEventListener('click',open));badge();
