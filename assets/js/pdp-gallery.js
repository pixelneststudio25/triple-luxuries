// Product photo viewer: main photo, thumbnails, swipe, tap to zoom.
import{Modal}from'./ui.js';
export function gallery(main,thumbs,bgs,full=[]){
  const tabs=[...thumbs.querySelectorAll('.th')];
  let cur=0,x0=null,swiped=false;
  const layer=i=>{const d=document.createElement('div');d.style.background=bgs[i];return d};
  const mark=()=>tabs.forEach((t,j)=>t.setAttribute('aria-current',j===cur));
  const show=i=>{
    i=(i+bgs.length)%bgs.length;if(i===cur)return;cur=i;mark();
    const d=layer(i);d.style.opacity=0;main.append(d);d.offsetWidth;d.style.opacity=1;
    setTimeout(()=>{while(main.children.length>1&&main.firstChild!==d)main.firstChild.remove()},400);
  };
  main.replaceChildren(layer(0));mark();
  tabs.forEach((t,i)=>t.addEventListener('click',()=>show(i)));
  main.addEventListener('pointerdown',e=>{x0=e.clientX;swiped=false});
  main.addEventListener('pointerup',e=>{if(x0===null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>40){swiped=true;show(cur+(dx<0?1:-1))}});
  main.style.touchAction='pan-y';
  if(full.length){
    main.classList.add('gal__zoom');main.tabIndex=0;main.setAttribute('role','button');main.setAttribute('aria-label','Zoom photo');
    const zoom=()=>{
      const z=document.createElement('div');z.className='zm';
      const im=document.createElement('img');im.src=full[cur%full.length];im.alt='';z.append(im);
      z.addEventListener('click',()=>z.classList.toggle('in'));
      Modal.open({variant:'full',node:z});
    };
    main.addEventListener('click',()=>{if(!swiped)zoom()});
    main.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();zoom()}});
  }
  return show;
}
