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
export const products=raw.map((p,i)=>({id:'d'+i,slug:p.name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),dummy:true,status:'made-to-order',...p}));
export const rooms={'triple-crochet':{name:'Triple Crochet',tag:'Softly made, beautifully worn'},'shaloms-creations':{name:"Shalom\u2019s Creations",tag:'Stitched to fit you'},accessories:{name:'Accessories',tag:'The finishing touches'}};
export const bundles=[{slug:'the-blush-edit',name:'The Blush Edit',room:'triple-crochet',price:2600,blurb:'Three soft pinks for every mood.',items:['Rosé Satin scrunchie','Blush Cloud scrunchie','Peach Bellini scrunchie']},
{slug:'the-cocoa-edit',name:'The Cocoa Edit',room:'triple-crochet',price:3800,blurb:'Deep, warm neutrals that go with everything.',items:['Cocoa Velvet scrunchie','Mocha Twist scrunchie','Plum Night scrunchie','Honey Butter scrunchie']}];
export const bundleOf=b=>{const its=b.items.map(n=>products.find(p=>p.name===n)),orig=its.reduce((t,p)=>t+p.price,0);return{...b,its,orig,saves:orig-b.price}};
