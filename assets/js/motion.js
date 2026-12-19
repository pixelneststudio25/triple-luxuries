const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Reveal once at 15% visibility
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('[data-reveal],.hair').forEach(el=>reduce?el.classList.add('is-in'):io.observe(el));
// Header: shrink after 40px, hide on scroll down, show on scroll up (12px dead zone)
const hdr=document.querySelector('.hdr');let last=scrollY;
addEventListener('scroll',()=>{const y=scrollY,d=y-last;hdr.classList.toggle('is-scrolled',y>40);
  if(Math.abs(d)>12){hdr.classList.toggle('is-hidden',d>0&&y>160&&!hdr.matches(':focus-within,.menu-open'));last=y;document.body.classList.toggle('hdr-off',hdr.classList.contains('is-hidden'))}},{passive:true});
// Cursor "View" label (pointer devices only)
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!reduce){
  const c=document.createElement('div');c.className='cursor';c.textContent='View';document.body.append(c);
  let x=0,y=0,cx=0,cy=0;addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY});
  (function t(){cx+=(x-cx)*.18;cy+=(y-cy)*.18;c.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(t)})();
  document.addEventListener('pointerover',e=>c.classList.toggle('is-on',!!e.target.closest('[data-cursor="view"]')));
}
