import{settings,naira}from'./settings.js';
export const waLink=t=>`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(t)}`;
const url=s=>`${location.origin}/product/?s=${s}`,fee=()=>`Delivery to Abuja: ${naira(settings.deliveryFee)}`;
export const msgProduct=(p,{qty=1,gift=false,note='',colour=''}={})=>['Hello Triple Luxuries, I would like to order:',`${p.name}${colour?`, colour: ${colour}`:''}${qty>1?`, x${qty}`:''}, ${naira(p.price*qty)}`,gift?`Gift: yes${note?`, note: ${note}`:''}`:null,fee(),`Link: ${url(p.slug)}`].filter(Boolean).join('\n');
export const msgMeasure=(p,colour)=>`Hello Triple Luxuries, I would like ${p.name}${colour?` in ${colour}`:''}. My measurements:\nBust:\nWaist:\nHips:\nLength:\nOccasion and date needed:\nLink: ${url(p.slug)}`;
export const msgNotify=p=>`Hello Triple Luxuries, please let me know when ${p.name} is available again.\nLink: ${url(p.slug)}`;
export const msgBasket=(lines,S,total,saved)=>['Hello Triple Luxuries, I would like to order:',...lines.map((l,i)=>`${i+1}. ${l.name}${l.bundle?` (${l.sub})`:''}${l.colour?`, colour: ${l.colour}`:''}, x${l.qty}, ${naira(l.price*l.qty)}`),saved?`Bundle savings: ${naira(saved)}`:null,S.gift?`Gift: yes${S.note?`, note: ${S.note}`:''}`:null,fee(),`Estimated total: ${naira(total)}`,'Links:',...lines.filter(l=>!l.bundle).map(l=>url(l.slug))].filter(Boolean).join('\n');
