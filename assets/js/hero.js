// Mobile hero: full-bleed crossfade through the slides. Cycle 7.4s (6s hold + 1.4s fade).
const root=document.querySelector('.hero2');
if(root&&root.querySelector('.mslide')){
const sl=[...root.querySelectorAll('.mslide')],bars=[...root.querySelectorAll('.mbar button')],pb=root.querySelector('.mpause');
const mq=matchMedia('(max-width:767px)'),T=7400;let i=0,t,start=0,left=T,running=false,paused=matchMedia('(prefers-reduced-motion:reduce)').matches,seen=true;
const PAUSE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg>',PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10-6.5z"/></svg>';
const load=n=>{const s=sl[n%sl.length];if(!s.dataset.img||s.style.getPropertyValue('--img'))return;const im=new Image();im.onload=()=>s.style.setProperty('--img',`url(${s.dataset.img})`);im.src=s.dataset.img};
const allowed=()=>!paused&&seen&&!document.hidden&&mq.matches;
function stop(){if(running){clearTimeout(t);left=Math.max(400,left-(Date.now()-start));running=false}root.classList.add('is-paused')}
function go(){if(running)return;running=true;start=Date.now();root.classList.remove('is-paused');t=setTimeout(()=>{running=false;left=T;show(i+1)},left)}
const sync=()=>allowed()?go():stop();
function show(n){i=(n+sl.length)%sl.length;clearTimeout(t);running=false;left=T;
  sl.forEach((s,k)=>s.classList.toggle('is-on',k===i));
  bars.forEach((b,k)=>{b.classList.toggle('done',k<i);b.classList.toggle('act',k===i);b.setAttribute('aria-current',k===i);const f=b.querySelector('i');f.style.animation='none';void f.offsetWidth;f.style.animation=''});
  load(i+1);sync()}
const icon=()=>{pb.innerHTML=paused?PLAY:PAUSE;pb.setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow')};
pb.addEventListener('click',()=>{paused=!paused;icon();sync()});bars.forEach((b,k)=>b.addEventListener('click',()=>show(k)));
document.addEventListener('visibilitychange',sync);mq.addEventListener('change',sync);
new IntersectionObserver(e=>{seen=e[0].isIntersecting;sync()},{threshold:.2}).observe(root);
let x0=null;root.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});
root.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>50)show(i+(dx<0?1:-1))});
icon();load(1);show(0);
}
