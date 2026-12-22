// Serves the product page with that product's own title, price and photo, for link previews.
const FS='https://firestore.googleapis.com/v1/projects/triple-luxuries/databases/(default)/documents/products/';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
module.exports=async(req,res)=>{
  const slug=String(req.query.s||'').replace(/[^a-z0-9-]/gi,''),origin=`https://${req.headers.host}`;
  let html;
  try{const r=await fetch(origin+'/product');if(!r.ok)throw 0;html=await r.text()}
  catch(_){res.statusCode=302;res.setHeader('Location','/product?s='+slug);return res.end()}
  try{const r=await fetch(FS+slug);if(r.ok){const f=(await r.json()).fields||{};
    if(!f.hidden?.booleanValue){
      const name=f.name?.stringValue||'Triple Luxuries',price=Number(f.price?.integerValue??f.price?.doubleValue??0);
      const title=`${name}, \u20A6${price.toLocaleString('en-NG')} | Triple Luxuries`,desc=f.description?.stringValue||'Made with care in Abuja.';
      const first=f.images?.arrayValue?.values?.[0]?.stringValue;
      const image=first?first.replace('/upload/','/upload/c_limit,w_1200,h_1200,f_jpg,q_auto/'):origin+'/og-default.png';
      const tags=`<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${esc(image)}"><meta property="og:url" content="${origin}/p/${slug}">`;
      html=html.replace(/<title>[\s\S]*?<\/title>|<meta (?:name="description"|property="og:(?:title|description|image(?::[a-z]+)?|url)")[^>]*>|<link rel="canonical"[^>]*>/g,'').replace('<head>',()=>'<head>'+tags.replace(/^/,'<meta charset="utf-8">'));
  }}}catch(_){}
  res.setHeader('Content-Type','text/html; charset=utf-8');
  res.setHeader('Cache-Control','s-maxage=60, stale-while-revalidate=300');
  res.end(html);
};
