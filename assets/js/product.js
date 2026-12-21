import{products,rooms,failed}from'./data.js';import{naira}from'./settings.js';import{card,photo,esc,img}from'./card.js';import{gallery}from'./gallery.js';import{Picks}from'./picks.js';import{waLink,msgProduct,msgMeasure,msgNotify}from'./wa.js';import{Modal,toast}from'./ui.js';
const $=s=>document.querySelector(s),root=$('#pdp');let p,qty=1,gift=false,note='',colour='',slide;
const slugOf=()=>new URLSearchParams(location.search).get('s')||decodeURIComponent(location.pathname.split('/').filter(Boolean).pop());
const bg=i=>photo(p,i);
const readyBy=()=>{const d=new Date();d.setDate(d.getDate()+5);return d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})};
function recent(){let r=[];try{r=JSON.parse(localStorage.getItem('tl-recent'))||[]}catch(_){}r=[p.slug,...r.filter(s=>s!==p.slug)].slice(0,6);try{localStorage.setItem('tl-recent',JSON.stringify(r))}catch(_){}return r.filter(s=>s!==p.slug).map(s=>products.find(x=>x.slug===s)).filter(Boolean).slice(0,4)}
function view(slug){p=products.find(x=>x.slug===slug);if(!p){root.innerHTML='<div class="empty"><h1>'+(failed?'We could not load this piece':'We could not find that piece')+'</h1><p>'+(failed?'Check your connection and refresh.':'But the rooms are right here.')+'</p><a class="btn" href="/shop">Browse all pieces</a></div>';return}
  qty=1;gift=false;note='';colour=p.colours[0]?.name||'';document.title=p.name+' | Triple Luxuries';
  const n=p.images?.length||4,out=p.status==='sold-out',cloth=p.room==='shaloms-creations',cs=p.colours;
  const rel=products.filter(x=>x.room===p.room&&x.slug!==p.slug).slice(0,4),rv=recent();
  root.innerHTML=`<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/shop/${p.room}">${rooms[p.room].name}</a> / <span>${p.name}</span></nav>
<div class="pdp"><div class="gal"><div class="gal__main ph" id="gm"></div><div class="gal__thumbs">${[...Array(n).keys()].map(i=>`<button class="th" data-v="${i}" aria-label="Photo ${i+1}" style="background:${bg(i)}"></button>`).join('')}</div></div>
<div class="info"><h1>${p.name}</h1><p class="price">${naira(p.price)}</p><small class="tag">${p.origin==='handmade'?'Handmade by us':'Curated by us'}</small>
${cs.length?`<p class="lbl" style="margin:var(--s5) 0 0">Colour: <b id="cn">${esc(colour)}</b></p><div class="sws" role="radiogroup" aria-label="Colour">${cs.map((c,i)=>`<button class="sw-b" role="radio" aria-checked="${!i}" aria-label="${esc(c.name)}" data-c="${i}"><i style="background:${esc(c.hex)}"></i></button>`).join('')}</div>`:''}
<p class="ready">${out?'This one has flown.':`Made for you in 3 to 5 days. Order today, ready by <b>${readyBy()}</b>.`}</p>
${out||cloth?'':`<div class="row2"><div class="step" role="group" aria-label="Quantity"><button id="dec" aria-label="Decrease">&minus;</button><output id="q">1</output><button id="inc" aria-label="Increase">+</button></div><label class="switch"><input type="checkbox" id="gift"><i></i>This is a gift</label></div><div id="gn" hidden><textarea id="gnote" class="inp" rows="2" placeholder="Gift note" aria-label="Gift note"></textarea></div>`}
<div class="acts"><a class="btn" id="wa" target="_blank" rel="noopener" href="#">${out?'Ask to be notified':cloth?'Discuss measurements on WhatsApp':'Order on WhatsApp'}</a>${out?'':'<button class="btn btn--ghost" id="save">Save to My Picks</button>'}${cloth?'<button class="btn btn--ghost" id="guide">How to measure</button>':''}<button class="linkbtn" id="share">Share this piece</button></div>
<details><summary>Details</summary><p>${p.dummy?'Sample product description. The sisters will write the real one in admin.':''} Made with care in Abuja.</p></details><details><summary>Care</summary><p>Hand wash gently in cool water and dry flat to keep colours and shape.</p></details><details><summary>Delivery</summary><p>Abuja delivery. The fee and timing are confirmed on WhatsApp.</p></details></div></div>
<section class="section" style="padding-block:var(--s7) 0"><h2>You might also like</h2><div class="grid">${rel.map(card).join('')}</div></section>${rv.length?`<section class="section" style="padding-block:0"><h2>Recently viewed</h2><div class="grid">${rv.map(card).join('')}</div></section>`:''}`;
  const bar=document.querySelector('.pbar')||document.body.appendChild(Object.assign(document.createElement('div'),{className:'pbar'}));
  bar.innerHTML=`<div class="ph" style="width:44px;background:${photo(p)}"></div><b>${naira(p.price)}</b><a class="btn" id="wa2" target="_blank" rel="noopener" href="#">${out?'Notify me':cloth?'Discuss on WhatsApp':'Order on WhatsApp'}</a>`;
  slide=gallery($('#gm'),$('.gal__thumbs'),[...Array(n).keys()].map(bg),(p.images||[]).map(u=>u.replace('/upload/','/upload/w_1600,f_auto,q_auto/')));
  upd();new IntersectionObserver(([e])=>bar.classList.toggle('is-on',!e.isIntersecting&&e.boundingClientRect.top<0)).observe($('#wa'));document.querySelectorAll('.reveal').forEach(x=>x.classList.add('is-in'));
  document.querySelectorAll('.card').forEach(c=>c.classList.add('is-in'));}
function upd(){const a=out=>p.status==='sold-out'?msgNotify(p):p.room==='shaloms-creations'?msgMeasure(p,colour):msgProduct(p,{qty,gift,note,colour});[$('#wa'),$('#wa2')].forEach(x=>x&&(x.href=waLink(a())))}
document.addEventListener('click',async e=>{const t=e.target;
  const sw=t.closest('.sw-b');if(sw){colour=p.colours[+sw.dataset.c].name;$('#cn').textContent=colour;document.querySelectorAll('.sw-b').forEach(x=>x.setAttribute('aria-checked',x===sw));const k=(p.images||[]).indexOf(p.colours[+sw.dataset.c].photo);if(k>-1)slide(k);upd()}
  if(t.closest('#inc')){qty=Math.min(20,qty+1);$('#q').textContent=qty;upd()}if(t.closest('#dec')){qty=Math.max(1,qty-1);$('#q').textContent=qty;upd()}
  if(t.closest('#save'))Picks.add('p:'+p.slug+(colour?'|'+colour:''),qty);
  if(t.closest('#guide'))Modal.open({title:'How to measure',html:'<ol class="guide"><li><b>Bust:</b> around the fullest part, tape level under the arms.</li><li><b>Waist:</b> around the narrowest part, usually just above the navel.</li><li><b>Hips:</b> around the fullest part, about 20 cm below the waist.</li><li><b>Length:</b> from the shoulder down to where you want the piece to end.</li></ol><p style="margin-top:var(--s3)">Send these in the chat with a photo of a piece you love the fit of.</p>',footer:'<button class="btn" data-modal-close>Got it</button>'});
  if(t.closest('#share')){const d={title:p.name,url:`${location.origin}/p/${p.slug}`};if(navigator.share)try{await navigator.share(d)}catch(_){}else{try{await navigator.clipboard.writeText(d.url);toast('Link copied')}catch(_){toast('Copy the link from the address bar')}}}});
document.addEventListener('change',e=>{if(e.target.id==='gift'){gift=e.target.checked;$('#gn').hidden=!gift;upd()}});document.addEventListener('input',e=>{if(e.target.id==='gnote'){note=e.target.value;upd()}});
addEventListener('popstate',()=>view(slugOf()));view(slugOf());
// Phones and tablets: open on the details briefly, then glide up to the photos. Any touch or scroll cancels it.
const info=$('.info'),nav=performance.getEntriesByType('navigation')[0];
if(info&&nav?.type!=='back_forward'&&matchMedia('(max-width:899px)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  history.scrollRestoration='manual';scrollTo({top:info.getBoundingClientRect().top+scrollY-($('.hdr')?.offsetHeight||64),behavior:'instant'});
  const ev=['touchstart','wheel','keydown','pointerdown'],off=()=>ev.forEach(e=>removeEventListener(e,cancel)),cancel=()=>{clearTimeout(t);off()},t=setTimeout(()=>{off();scrollTo({top:0,behavior:'smooth'})},850);
  ev.forEach(e=>addEventListener(e,cancel,{passive:true}))}
