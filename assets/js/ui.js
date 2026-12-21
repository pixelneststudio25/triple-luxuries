// Shared UI layer: Modal (dialog, sheet, drawer, confirm), Dropdown (custom select), Toast.
const X='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>',CHK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',CHEV='<svg class="dd__chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>';
const FOC='a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])';
export const Modal={
  open({title='',html='',node,footer='',variant='auto',onClose,guard}={}){
    const v=variant==='auto'?(matchMedia('(max-width:639px)').matches?'sheet':'dialog'):variant,id='md'+Math.random().toString(36).slice(2,7);
    const el=document.createElement('div');el.className='md md--'+v;
    el.innerHTML=`<div class="md__bg" data-modal-close></div><div class="md__panel" role="dialog" aria-modal="true" aria-labelledby="${id}" tabindex="-1"><span class="md__grab"></span><header class="md__head"><h2 id="${id}">${title}</h2><button class="ico" data-modal-close aria-label="Close">${X}</button></header><div class="md__body"></div>${footer?`<footer class="md__foot">${footer}</footer>`:''}</div>`;
    const body=el.querySelector('.md__body'),panel=el.querySelector('.md__panel');node?body.append(node):body.innerHTML=html;
    const prev=document.activeElement;let resolve;const done=new Promise(r=>resolve=r);
    const touched=[...document.body.children].filter(c=>!c.inert&&!c.classList.contains('toasts'));touched.forEach(c=>c.inert=true);
    document.body.append(el);document.body.style.paddingRight=(innerWidth-document.documentElement.clientWidth)+'px';document.body.classList.add('lock');
    requestAnimationFrame(()=>{el.classList.add('is-open');panel.focus()});
    let closed=false,asking=false;const close=async(val=false)=>{if(closed||asking)return;if(val===false&&guard){asking=true;const ok=await guard();asking=false;if(!ok)return}closed=true;el.classList.remove('is-open');el.classList.add('is-out');
      setTimeout(()=>{el.remove();touched.forEach(c=>c.inert=false);if(!document.querySelector('.md')){document.body.classList.remove('lock');document.body.style.paddingRight=''}prev?.focus?.();onClose?.(val);resolve(val)},260)};
    el.addEventListener('click',e=>{const b=e.target.closest('[data-val]');if(b)return close(b.dataset.val);if(e.target.closest('[data-modal-close]'))close(false)});
    el.addEventListener('keydown',e=>{if(e.key==='Escape'&&[...document.querySelectorAll('.md')].pop()===el){e.stopPropagation();close(false)}
      if(e.key==='Tab'){const f=[...panel.querySelectorAll(FOC)].filter(x=>x.offsetParent!==null||x===document.activeElement);if(!f.length)return;const a=f[0],z=f.at(-1);
        if(e.shiftKey&&(document.activeElement===a||document.activeElement===panel)){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
    if(v==='sheet'){let y0=null,dy=0;const h=el.querySelector('.md__grab'),hd=el.querySelector('.md__head');
      [h,hd].forEach(t=>{t.addEventListener('touchstart',e=>{y0=e.touches[0].clientY;dy=0;panel.style.transition='none'},{passive:true});
        t.addEventListener('touchmove',e=>{if(y0===null)return;dy=Math.max(0,e.touches[0].clientY-y0);panel.style.transform=`translateY(${dy}px)`},{passive:true});
        t.addEventListener('touchend',()=>{if(y0===null)return;panel.style.transition='';panel.style.transform='';y0=null;if(dy>90)close(false)})})}
    return{el,close,done};
  },
  confirm({title='Are you sure?',message='',confirm='Confirm',cancel='Cancel',danger=false}={}){
    return Modal.open({title,html:`<p>${message}</p>`,footer:`<button class="btn btn--ghost" data-val="0">${cancel}</button><button class="btn${danger?' btn--danger':''}" data-val="1">${confirm}</button>`}).done.then(v=>v==='1')}
};
export async function busy(b,fn){if(!b)return fn();if(b.classList.contains('is-busy'))return;b.classList.add('is-busy');b.setAttribute('aria-busy','true');try{const[r]=await Promise.all([fn(),new Promise(r=>setTimeout(r,500))]);return r}finally{b.classList.remove('is-busy');b.removeAttribute('aria-busy')}}
export function toast(msg,{undo=false,ms=4000}={}){
  let c=document.querySelector('.toasts');if(!c){c=document.createElement('div');c.className='toasts';c.setAttribute('aria-live','polite');document.body.append(c)}
  const t=document.createElement('div');t.className='toast';t.innerHTML=`<span>${msg}</span>${undo?'<button data-u>Undo</button>':''}`;c.append(t);requestAnimationFrame(()=>t.classList.add('is-in'));
  return new Promise(r=>{const end=v=>{if(!t.isConnected)return;t.classList.remove('is-in');setTimeout(()=>t.remove(),300);r(v)};t.querySelector('[data-u]')?.addEventListener('click',()=>end('undo'));setTimeout(()=>end('timeout'),ms)})}
export function dropdown(sel){
  if(sel._dd)return;sel._dd=1;const label=sel.dataset.label||'Select';sel.classList.add('sr');sel.tabIndex=-1;sel.setAttribute('aria-hidden','true');
  const w=document.createElement('div');w.className='dd';sel.before(w);w.append(sel);
  const btn=document.createElement('button');btn.type='button';btn.className='dd__btn';btn.setAttribute('aria-haspopup','listbox');btn.setAttribute('aria-expanded','false');
  btn.innerHTML=`<span class="dd__val"></span>${CHEV}`;const ul=document.createElement('ul');ul.className='dd__list';ul.setAttribute('role','listbox');ul.tabIndex=-1;ul.hidden=true;ul.setAttribute('aria-label',label);
  ul.innerHTML=[...sel.options].map((o,i)=>`<li role="option" id="${sel.id||'dd'}-o${i}" data-i="${i}">${o.text}${CHK}</li>`).join('');w.append(btn,ul);
  const lis=[...ul.children],val=btn.querySelector('.dd__val');let act=0,buf='',bt;
  const sync=()=>{val.textContent=sel.options[sel.selectedIndex].text;btn.setAttribute('aria-label',`${label}: ${val.textContent}`);lis.forEach((l,j)=>l.setAttribute('aria-selected',j===sel.selectedIndex))};
  const set=i=>{sel.selectedIndex=i;sel.dispatchEvent(new Event('change',{bubbles:true}));sync()};
  const mark=i=>{act=(i+lis.length)%lis.length;lis.forEach((l,j)=>l.classList.toggle('is-act',j===act));ul.setAttribute('aria-activedescendant',lis[act].id);lis[act].scrollIntoView({block:'nearest'})};
  const isOpen=()=>btn.getAttribute('aria-expanded')==='true';
  function open(){if(matchMedia('(max-width:639px)').matches){const m=Modal.open({title:label,variant:'sheet',html:`<div role="radiogroup" aria-label="${label}">${[...sel.options].map((o,i)=>`<button class="dd__row" role="radio" aria-checked="${i===sel.selectedIndex}" data-i="${i}">${o.text}${CHK}</button>`).join('')}</div>`});
      m.el.addEventListener('click',e=>{const r=e.target.closest('[data-i]');if(r){set(+r.dataset.i);m.close()}});return}
    ul.hidden=false;ul.classList.remove('up');btn.setAttribute('aria-expanded','true');const r=ul.getBoundingClientRect();if(r.bottom>innerHeight-8&&btn.getBoundingClientRect().top>r.height+16)ul.classList.add('up');
    requestAnimationFrame(()=>ul.classList.add('is-open'));mark(sel.selectedIndex);ul.focus()}
  function close(focus=true){if(!isOpen())return;btn.setAttribute('aria-expanded','false');ul.classList.remove('is-open');setTimeout(()=>{if(!isOpen())ul.hidden=true},240);if(focus)btn.focus()}
  btn.addEventListener('click',()=>isOpen()?close():open());
  btn.addEventListener('keydown',e=>{if(['ArrowDown','ArrowUp','Enter',' '].includes(e.key)){e.preventDefault();open()}});
  ul.addEventListener('keydown',e=>{const k=e.key;if(k==='ArrowDown'){e.preventDefault();mark(act+1)}else if(k==='ArrowUp'){e.preventDefault();mark(act-1)}else if(k==='Home'){e.preventDefault();mark(0)}else if(k==='End'){e.preventDefault();mark(lis.length-1)}
    else if(k==='Enter'||k===' '){e.preventDefault();set(act);close()}else if(k==='Escape'){e.stopPropagation();close()}else if(k==='Tab')close(false);
    else if(k.length===1){buf+=k.toLowerCase();clearTimeout(bt);bt=setTimeout(()=>buf='',600);const i=[...sel.options].findIndex(o=>o.text.toLowerCase().startsWith(buf));if(i>-1)mark(i)}});
  ul.addEventListener('click',e=>{const l=e.target.closest('li');if(l){set(+l.dataset.i);close()}});
  document.addEventListener('pointerdown',e=>{if(!w.contains(e.target))close(false)});sync();
}
document.querySelectorAll('select[data-dd]').forEach(dropdown);
