const $=(s,r=document)=>r.querySelector(s),hdr=$('.hdr'),mega=$('.mega'),shopBtn=$('[data-shop]'),sheet=$('.sheet'),menuBtn=$('.menu-btn'),main=$('main');
// Desktop mega menu: hover intent 120ms, grace 200ms, click and keyboard
let openT,closeT;const setMega=o=>{mega.classList.toggle('is-open',o);shopBtn.setAttribute('aria-expanded',o);hdr.classList.toggle('menu-open',o)};
[shopBtn,mega].forEach(el=>{el.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse')return;clearTimeout(closeT);openT=setTimeout(()=>setMega(true),120)});
  el.addEventListener('pointerleave',e=>{if(e.pointerType!=='mouse')return;clearTimeout(openT);closeT=setTimeout(()=>setMega(false),200)})});
shopBtn.addEventListener('click',()=>setMega(!mega.classList.contains('is-open')));
addEventListener('keydown',e=>{if(e.key==='Escape'){setMega(false);closeSheet()}});
document.addEventListener('click',e=>{if(!e.target.closest('.mega,[data-shop]'))setMega(false)});
// Mobile sheet: scroll lock, inert page, focus trap, swipe down to close
const focusables=()=>[...sheet.querySelectorAll('a,button,summary')].filter(e=>!e.closest('[hidden]'));
function openSheet(){sheet.classList.add('is-open');document.body.classList.add('lock');main.inert=true;menuBtn.setAttribute('aria-expanded',true);setTimeout(()=>focusables()[0].focus(),50)}
function closeSheet(){if(!sheet.classList.contains('is-open'))return;sheet.classList.remove('is-open');document.body.classList.remove('lock');main.inert=false;menuBtn.setAttribute('aria-expanded',false);menuBtn.focus()}
menuBtn.addEventListener('click',openSheet);sheet.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',closeSheet));
sheet.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const f=focusables(),a=f[0],z=f.at(-1);
  if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}});
let sy=0;sheet.addEventListener('touchstart',e=>sy=e.touches[0].clientY,{passive:true});
sheet.addEventListener('touchend',e=>{if(sheet.scrollTop===0&&sy-e.changedTouches[0].clientY>90)closeSheet()});
matchMedia('(min-width:1024px)').addEventListener('change',e=>e.matches&&closeSheet());
// Announcement bar: dismiss remembered for the session
const ab=$('.announce');try{if(sessionStorage.getItem('tl-ann'))ab?.remove(),document.body.classList.add('no-announce')}catch(_){}
$('.announce button')?.addEventListener('click',()=>{ab?.remove();document.documentElement.style.setProperty('--announce-h','0px');document.body.classList.add('no-announce');try{sessionStorage.setItem('tl-ann',1)}catch(_){}});
