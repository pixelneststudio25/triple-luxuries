const T=window.__tl,seg=document.querySelectorAll('[data-theme-seg]'),btn=document.querySelector('[data-theme-btn]');
const ico={light:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>',dark:'<path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z"/>'};
const label={auto:'Auto',light:'Light',dark:'Dark'};
function paint(){const m=T.mode(),th=document.documentElement.dataset.theme;
  if(btn){btn.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${ico[th]}</svg>`;btn.setAttribute('aria-label',`Theme: ${label[m]}. Change theme`);btn.title=`Theme: ${label[m]}`}
  seg.forEach(s=>s.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m)));
  document.querySelector('meta[name=theme-color]')?.setAttribute('content',th==='dark'?'#1C110B':'#FFFBF5')}
seg.forEach(s=>{s.innerHTML=['auto','light','dark'].map(m=>`<button data-m="${m}" aria-pressed="false">${label[m]}</button>`).join('');s.classList.add('seg');s.setAttribute('role','group');s.setAttribute('aria-label','Theme');
  s.addEventListener('click',e=>{const b=e.target.closest('button');if(b){T.set(b.dataset.m);paint()}})});
btn?.addEventListener('click',()=>{const o=['auto','light','dark'];T.set(o[(o.indexOf(T.mode())+1)%3]);paint()});
new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});paint();
