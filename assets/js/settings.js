// Phase 0 placeholder. Phase 1 loads this document from Firestore (admin-editable).
export const settings={whatsapp:'2348075511221',deliveryFee:1000,turnaround:'3 to 5 days',
  announce:'Christmas Season orders: order early so your piece is ready in time.',
  ig:{tc:'https://www.instagram.com/triple.crochet6/',sc:'https://www.instagram.com/shalom.creations5/'}};
export const naira=n=>'₦'+Number(n).toLocaleString('en-NG');
document.querySelectorAll('[data-fee]').forEach(e=>e.textContent=naira(settings.deliveryFee));
document.querySelectorAll('[data-wa]').forEach(a=>a.href='https://wa.me/'+settings.whatsapp+'?text='+encodeURIComponent('Hello Triple Luxuries, I would like to ask about an order.'));
const a=document.querySelector('.announce span');if(a)a.textContent=settings.announce;
