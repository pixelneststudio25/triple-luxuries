import{configured,firebaseConfig}from'./config.js';
// Dummy catalogue (Phase 1a). Phase 1b replaces this with Firestore reads. Every item is flagged dummy.
const S=(n,hex,p,f)=>({name:n+' scrunchie',room:'triple-crochet',category:'Scrunchies',colour:n.split(' ')[0]==='Rosé'?'Rose':n.split(' ')[0],hex,price:p,origin:'handmade',featured:f});
const raw=[
S('Rosé Satin','#C98592',1000,1),S('Cocoa Velvet','#6B3F2C',1500,1),S('Ivory Pearl','#F2E8DA',1000,1),S('Blush Cloud','#F3C9C6',1000),
S('Champagne Silk','#D9BE8C',1500,1),S('Mocha Twist','#9B6F55',1000),S('Sage Whisper','#A9B59A',1000),S('Berry Cream','#B5546F',1500),
S('Lilac Haze','#C9B6D9',1000),S('Plum Night','#5B3A55',1500),S('Honey Butter','#E6C27A',1000),S('Peach Bellini','#F2B8A0',1000),
{name:'Ada wrap dress',room:'shaloms-creations',category:'Dresses',colour:'Rose',hex:'#C98592',price:18000,origin:'handmade',featured:1},
{name:'Zara satin blouse',room:'shaloms-creations',category:'Tops',colour:'Ivory',hex:'#F2E8DA',price:9500,origin:'handmade'},
{name:'Nia pleated skirt',room:'shaloms-creations',category:'Skirts',colour:'Cocoa',hex:'#6B3F2C',price:12000,origin:'handmade'},
{name:'Tola two-piece set',room:'shaloms-creations',category:'Sets',colour:'Sage',hex:'#A9B59A',price:22000,origin:'handmade',status:'sold-out'},
{name:'Lila bow top',room:'shaloms-creations',category:'Tops',colour:'Blush',hex:'#F3C9C6',price:8500,origin:'handmade'},
{name:'Pearl drop earrings',room:'accessories',category:'Earrings',colour:'Ivory',hex:'#F2E8DA',price:3500,origin:'curated',featured:1},
{name:'Gold bead necklace',room:'accessories',category:'Necklaces',colour:'Gold',hex:'#D9BE8C',price:5000,origin:'handmade'},
{name:'Satin headband',room:'accessories',category:'Headbands',colour:'Rose',hex:'#C98592',price:2500,origin:'handmade',featured:1},
{name:'Crochet mini bag',room:'accessories',category:'Bags',colour:'Cocoa',hex:'#6B3F2C',price:7500,origin:'handmade',featured:1},
{name:'Charm hoop earrings',room:'accessories',category:'Earrings',colour:'Gold',hex:'#D9BE8C',price:3000,origin:'curated'},
{name:'Velvet claw clip',room:'accessories',category:'Headbands',colour:'Plum',hex:'#5B3A55',price:2000,origin:'curated'}];
const dummy=raw.map((p,i)=>({id:'d'+i,slug:p.name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),dummy:true,status:'made-to-order',...p}));
export const rooms={'triple-crochet':{name:'Triple Crochet',tag:'Softly made, beautifully worn'},'shaloms-creations':{name:"Shalom\u2019s Creations",tag:'Stitched to fit you'},accessories:{name:'Accessories',tag:'The finishing touches'}};
const dummyB=[{slug:'the-blush-edit',name:'The Blush Edit',room:'triple-crochet',price:2600,blurb:'Three soft pinks for every mood.',items:['Rosé Satin scrunchie','Blush Cloud scrunchie','Peach Bellini scrunchie']},
{slug:'the-cocoa-edit',name:'The Cocoa Edit',room:'triple-crochet',price:3800,blurb:'Deep, warm neutrals that go with everything.',items:['Cocoa Velvet scrunchie','Mocha Twist scrunchie','Plum Night scrunchie','Honey Butter scrunchie']}];
const FS=`https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/(default)/documents`;
const val=v=>'stringValue'in v?v.stringValue:'integerValue'in v?+v.integerValue:'doubleValue'in v?v.doubleValue:'booleanValue'in v?v.booleanValue:'arrayValue'in v?(v.arrayValue.values||[]).map(val):'mapValue'in v?obj(v.mapValue.fields||{}):'timestampValue'in v?v.timestampValue:null;
const obj=f=>Object.fromEntries(Object.entries(f).map(([k,v])=>[k,val(v)]));
async function col(n){let out=[],tok='';do{const r=await fetch(`${FS}/${n}?pageSize=300${tok?'&pageToken='+tok:''}`);if(!r.ok)throw 0;const j=await r.json();out.push(...(j.documents||[]).map(d=>({...obj(d.fields||{}),id:d.name.split('/').pop()})));tok=j.nextPageToken}while(tok);return out}
async function live(){if(!configured)return null;const C='tl-live';try{const c=JSON.parse(localStorage.getItem(C));if(c&&Date.now()-c.t<60000)return c}catch(_){}
  try{const[p,b,st]=await Promise.race([Promise.all([col('products'),col('bundles'),col('settings')]),new Promise((_,j)=>setTimeout(j,8000))]);const d={t:Date.now(),p,b,s:st.find(x=>x.id==='site')||{}};try{localStorage.setItem(C,JSON.stringify(d))}catch(_){}return d}catch(_){try{return JSON.parse(localStorage.getItem(C))}catch(_){return null}}}
export const LIVE=await live();
export const dummyProducts=dummy,dummyBundles=dummyB;
export const failed=configured&&!LIVE;
const norm=p=>{const colours=Array.isArray(p.colours)?p.colours:p.colour?[{name:p.colour,hex:p.hex||'#E8B9BE'}]:[];return{...p,slug:configured?p.id:p.slug,colours,colour:colours[0]?.name||'',hex:colours[0]?.hex||p.hex||'#E8B9BE',status:p.status||'made-to-order',price:+p.price||0}};
export const products=(configured?(LIVE?.p||[]).filter(p=>!p.hidden):dummy).map(norm);
const find=n=>products.find(p=>p.id===n||p.name===n);
export const bundles=(configured?(LIVE?.b||[]):dummyB).filter(b=>!b.hidden).map(b=>({...b,slug:b.slug||b.id,price:+b.price||0,items:b.items||[]})).filter(b=>b.items.length>1&&b.items.every(find));
export const bundleOf=b=>{const its=b.items.map(find).filter(Boolean),orig=its.reduce((t,p)=>t+p.price,0);return{...b,its,orig,saves:Math.max(0,orig-b.price)}};
