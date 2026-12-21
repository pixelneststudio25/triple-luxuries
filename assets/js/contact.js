import{waLink}from'./wa.js';
document.getElementById('custom').addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.target),v=k=>String(d.get(k)||'').trim();
  const date=v('date')?new Date(v('date')+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}):'';
  const text=['Hello Triple Luxuries, I would like a custom order.',`Name: ${v('name')}`,`I would like: ${v('what')}`,v('colours')&&`Colours: ${v('colours')}`,v('occasion')&&`Occasion: ${v('occasion')}`,date&&`Needed by: ${date}`].filter(Boolean).join('\n');
  location.href=waLink(text)});
