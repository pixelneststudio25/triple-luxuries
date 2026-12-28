const S=(n,hex,p,f,fab)=>({name:n+' scrunchie',room:fab?'shaloms-creations':'triple-crochet',category:fab||'Crochet',colour:n.split(' ')[0]==='Rosé'?'Rose':n.split(' ')[0],hex,price:p,origin:'handmade',featured:f});
const raw=[
S('Rosé Satin','#C98592',1000,1,'Satin'),S('Cocoa Velvet','#6B3F2C',1500,1,'Velvet'),S('Ivory Pearl','#F2E8DA',1000,1),S('Blush Cloud','#F3C9C6',1000),
S('Champagne Silk','#D9BE8C',1500,1,'Silk'),S('Mocha Twist','#9B6F55',1000),S('Sage Whisper','#A9B59A',1000),S('Berry Cream','#B5546F',1500),
S('Lilac Haze','#C9B6D9',1000),S('Plum Night','#5B3A55',1500),S('Honey Butter','#E6C27A',1000),S('Peach Bellini','#F2B8A0',1000),
{name:'Pearl drop earrings',room:'accessories',category:'Earrings',colour:'Ivory',hex:'#F2E8DA',price:3500,origin:'curated',featured:1},
{name:'Gold bead necklace',room:'accessories',category:'Necklaces',colour:'Gold',hex:'#D9BE8C',price:5000,origin:'handmade'},
{name:'Satin headband',room:'accessories',category:'Headbands',colour:'Rose',hex:'#C98592',price:2500,origin:'handmade',featured:1},
{name:'Crochet mini bag',room:'accessories',category:'Bags',colour:'Cocoa',hex:'#6B3F2C',price:7500,origin:'handmade',featured:1},
{name:'Charm hoop earrings',room:'accessories',category:'Earrings',colour:'Gold',hex:'#D9BE8C',price:3000,origin:'curated'},
{name:'Velvet claw clip',room:'accessories',category:'Headbands',colour:'Plum',hex:'#5B3A55',price:2000,origin:'curated'}];
const dummy=raw.map((p,i)=>({id:'d'+i,slug:p.name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),dummy:true,status:'made-to-order',...p}));
export const rooms={'triple-crochet':{name:'Triple Crochet',tag:'Softly made, beautifully worn'},'shaloms-creations':{name:"Shalom\u2019s Creations",tag:'Softly sewn, beautifully worn'},accessories:{name:'Accessories',tag:'The finishing touches'}};
const dummyB=[{slug:'the-cocoa-edit',name:'The Cocoa Edit',room:'triple-crochet',price:3000,blurb:'Warm crocheted shades that go with everything.',items:['Mocha Twist scrunchie','Plum Night scrunchie','Honey Butter scrunchie']},
{slug:'the-silk-edit',name:'The Silk Edit',room:'shaloms-creations',price:3500,blurb:'Satin, velvet and silk, sewn to feel a little special.',items:['Rosé Satin scrunchie','Cocoa Velvet scrunchie','Champagne Silk scrunchie']},
{slug:'the-blush-edit',name:'The Blush Edit',room:'mixed',price:2600,blurb:'Three soft pinks, sewn and crocheted.',items:['Rosé Satin scrunchie','Blush Cloud scrunchie','Peach Bellini scrunchie']}];
export const dummyProducts=dummy,dummyBundles=dummyB;
export{dummy,dummyB};
