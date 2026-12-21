import{configured,firebaseConfig}from'./config.js';
// Dummy catalogue (Phase 1a). Phase 1b replaces this with Firestore reads. Every item is flagged dummy.
import{dummy,dummyB,rooms}from'./samples.js';
export{rooms};
const FS=`https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/(default)/documents`;
const val=v=>'stringValue'in v?v.stringValue:'integerValue'in v?+v.integerValue:'doubleValue'in v?v.doubleValue:'booleanValue'in v?v.booleanValue:'arrayValue'in v?(v.arrayValue.values||[]).map(val):'mapValue'in v?obj(v.mapValue.fields||{}):'timestampValue'in v?v.timestampValue:null;
const obj=f=>Object.fromEntries(Object.entries(f).map(([k,v])=>[k,val(v)]));
async function col(n){let out=[],tok='';do{const r=await fetch(`${FS}/${n}?pageSize=300${tok?'&pageToken='+tok:''}`);if(!r.ok)throw 0;const j=await r.json();out.push(...(j.documents||[]).map(d=>({...obj(d.fields||{}),id:d.name.split('/').pop()})));tok=j.nextPageToken}while(tok);return out}
async function live(){if(!configured)return null;const C='tl-live';try{const c=JSON.parse(localStorage.getItem(C));if(c&&Date.now()-c.t<600000){if(Date.now()-c.t>60000)fresh(C).catch(()=>{});return c}}catch(_){}
  return fresh(C).catch(()=>{try{return JSON.parse(localStorage.getItem(C))}catch(_){return null}})}
async function fresh(C){
  try{const[p,b,st]=await Promise.race([Promise.all([col('products'),col('bundles'),col('settings')]),new Promise((_,j)=>setTimeout(j,8000))]);const d={t:Date.now(),p,b,s:st.find(x=>x.id==='site')||{},st:st.find(x=>x.id==='story')};try{localStorage.setItem(C,JSON.stringify(d))}catch(_){}return d}catch(_){try{return JSON.parse(localStorage.getItem(C))}catch(_){return null}}}
export const LIVE=await live();
export const failed=configured&&!LIVE;
const norm=p=>{const colours=Array.isArray(p.colours)?p.colours:p.colour?[{name:p.colour,hex:p.hex||'#E8B9BE'}]:[];return{...p,slug:configured?p.id:p.slug,colours,colour:colours[0]?.name||'',hex:colours[0]?.hex||p.hex||'#E8B9BE',status:p.status||'made-to-order',price:+p.price||0}};
export const products=(configured?(LIVE?.p||[]).filter(p=>!p.hidden):dummy).map(norm);
const find=n=>products.find(p=>p.id===n||p.name===n);
export const bundles=(configured?(LIVE?.b||[]):dummyB).filter(b=>!b.hidden).map(b=>({...b,slug:b.slug||b.id,price:+b.price||0,items:b.items||[]})).filter(b=>b.items.length>1&&b.items.every(find));
export const bundleOf=b=>{const its=b.items.map(find).filter(Boolean),orig=its.reduce((t,p)=>t+p.price,0);return{...b,its,orig,saves:Math.max(0,orig-b.price)}};
