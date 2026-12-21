import{LIVE}from'./data.js';
const s=LIVE?.s||{};
export const settings={whatsapp:String(s.whatsapp||'2348075511221').replace(/\D/g,''),deliveryFee:Number(s.deliveryFee??1000),turnaround:'3 to 5 days',
  announce:s.announce??'Christmas Season orders: order early so your piece is ready in time.',announceOn:s.announceOn!==false,
  ig:{tc:'https://www.instagram.com/triple.crochet6/',sc:'https://www.instagram.com/shalom.creations5/'}};
export const naira=n=>'\u20A6'+Number(n).toLocaleString('en-NG');
document.querySelectorAll('[data-fee]').forEach(e=>e.textContent=naira(settings.deliveryFee));
document.querySelectorAll('[data-wa]').forEach(a=>a.href='https://wa.me/'+settings.whatsapp+'?text='+encodeURIComponent('Hello Triple Luxuries, I would like to ask about an order.'));
const a=document.querySelector('.announce span');if(a)a.textContent=settings.announce;
if(!settings.announceOn||!settings.announce){document.querySelector('.announce')?.remove();document.body.classList.add('no-announce');document.documentElement.style.setProperty('--announce-h','0px')}
