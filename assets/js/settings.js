import{LIVE}from'./data.js';
const s=LIVE?.s||{};
export const settings={whatsapp:String(s.whatsapp||'2348075511221').replace(/\D/g,''),deliveryFee:Number(s.deliveryFee??1000),turnaround:'3 to 5 days',
  announce:s.announce??'Christmas Season orders: order early so your piece is ready in time.',announceOn:s.announceOn!==false,
  ig:{tc:'https://www.instagram.com/triple.crochet6/',sc:'https://www.instagram.com/shalom.creations5/'},
  waGroup:s.waGroup||'https://chat.whatsapp.com/BvMvsez3e2WF3wrYQlPeDF?s=sw&p=a&iam=2'};
export const naira=n=>'\u20A6'+Number(n).toLocaleString('en-NG');
document.querySelectorAll('[data-fee]').forEach(e=>e.textContent=naira(settings.deliveryFee));
document.querySelectorAll('[data-wa]').forEach(a=>a.href='https://wa.me/'+settings.whatsapp+'?text='+encodeURIComponent('Hello Triple Luxuries, I would like to ask about an order.'));
document.querySelectorAll('[data-wagroup]').forEach(a=>a.href=settings.waGroup);
document.querySelector('.announce')?.remove();document.body.classList.add('no-announce');
document.getElementById('boot')?.classList.add('out');
let seen;try{seen=sessionStorage.getItem('tl-pop')}catch(_){}
if(!seen&&settings.announceOn&&settings.announce)setTimeout(async()=>{const{Modal}=await import('./ui.js');try{sessionStorage.setItem('tl-pop',1)}catch(_){}
  let t;const m=Modal.open({title:'A little note',variant:'dialog',html:'<p class="note"></p><i class="note__bar"></i>',footer:'<button class="btn" data-modal-close>Lovely, thank you</button>',onClose:()=>clearTimeout(t)});
  m.el.querySelector('.note').textContent=settings.announce;t=setTimeout(()=>m.close(),8000);
  m.el.addEventListener('pointerdown',()=>{clearTimeout(t);m.el.querySelector('.note__bar')?.remove()})},900);
