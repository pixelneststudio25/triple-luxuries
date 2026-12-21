import{Modal}from'./ui.js';
// Product photo slider: swipe, arrows, keyboard, looping timer with pause.
const HOLD=6500,A=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
let stop;
export function gallery(main,thumbs,slides,full=[]){
  stop?.();const n=slides.length;let i=0,t,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,held=false,seen=true;
  main.innerHTML=`<div class="car" tabindex="0" aria-label="Product photos">${slides.map((b,k)=>`<div role="img" aria-label="Photo ${k+1} of ${n}" style="background:${b}"></div>`).join('')}</div>`+(n>1?`<button class="car__a car__a--p" aria-label="Previous photo">${A('M15 5l-7 7 7 7')}</button><button class="car__a car__a--n" aria-label="Next photo">${A('M9 5l7 7-7 7')}</button><button class="car__pp"></button><span class="car__bar"><i></i></span>`:'');
  const car=main.querySelector('.car'),bar=main.querySelector('.car__bar i'),pp=main.querySelector('.car__pp');
  const mark=()=>[...thumbs.children].forEach((b,k)=>b.setAttribute('aria-current',k===i));
  const arm=()=>{clearTimeout(t);if(!bar)return;bar.className='';if(paused||held||!seen||document.hidden)return;void bar.offsetWidth;bar.className='run';t=setTimeout(()=>go(i+1),HOLD)};
  const go=k=>{car.scrollTo({left:((k+n)%n)*car.clientWidth,behavior:'smooth'})};
  const label=()=>{if(pp){pp.innerHTML=A(paused?'M8 5l11 7-11 7z':'M8 5v14M16 5v14');pp.setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow')}};
  car.addEventListener('scroll',()=>{const k=Math.round(car.scrollLeft/car.clientWidth);if(k!==i){i=k;mark();arm()}},{passive:true});
  car.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(i+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(i-1)}});
  main.addEventListener('click',onClick);
  function onClick(e){if(e.target.closest('.car__a--p'))go(i-1);else if(e.target.closest('.car__a--n'))go(i+1);else if(e.target.closest('.car__pp')){paused=!paused;label();arm()}else if(e.target.closest('.car')&&full[i]){held=true;arm();const m=Modal.open({title:'Tap photo to zoom',variant:'full',html:`<div class="zm"><img src="${full[i]}" alt="Enlarged product photo"></div>`,onClose:()=>{held=false;arm()}});m.el.querySelector('.zm').onclick=e=>e.currentTarget.classList.toggle('in')}}
  const hold=v=>()=>{held=v;arm()},on=hold(true),off=hold(false);
  car.addEventListener('touchstart',on,{passive:true});car.addEventListener('touchend',off);car.addEventListener('touchcancel',off);
  main.onpointerenter=e=>{if(e.pointerType==='mouse')on()};main.onpointerleave=e=>{if(e.pointerType==='mouse')off()};
  thumbs.onclick=e=>{const b=e.target.closest('[data-v]');if(b)go(+b.dataset.v)};
  document.addEventListener('visibilitychange',arm);
  const io=new IntersectionObserver(([e])=>{seen=e.isIntersecting;arm()},{threshold:.5});io.observe(main);
  stop=()=>{clearTimeout(t);io.disconnect();document.removeEventListener('visibilitychange',arm);main.removeEventListener('click',onClick)};
  label();mark();arm();
  return go;
}
