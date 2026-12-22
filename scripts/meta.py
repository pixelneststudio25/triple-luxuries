#!/usr/bin/env python3
"""Titles, descriptions and share tags for every public page. Change SITE when the domain changes."""
import glob,re,html
SITE='https://triple-luxuries.vercel.app'
P={ # path: (title, image, description)
'index.html':('Triple Luxuries | Little luxuries, made with love','/og-default.png','Handmade scrunchies, crochet, made-to-measure clothes and accessories by three sisters in Abuja.'),
'shop/index.html':('Shop All Pieces | Triple Luxuries','/og/shop.jpg','Browse handmade crochet, sewn pieces and accessories, and order easily on WhatsApp.'),
'shop/triple-crochet/index.html':('Triple Crochet | Triple Luxuries','/og/triple-crochet.jpg','Handmade scrunchies and crochet pieces in soft colours, made to order in Abuja.'),
'shop/shaloms-creations/index.html':("Shalom’s Creations | Triple Luxuries",'/og/shaloms-creations.jpg','Clothes sewn to your measure, with custom colours and sizes. Cute, classy, handmade.'),
'shop/accessories/index.html':('Accessories | Triple Luxuries','/og/accessories.jpg','Bags, earrings, necklaces, headbands and more finishing touches, chosen and made by three sisters.'),
'bundles/index.html':('Bundles | Triple Luxuries','/og/bundles.jpg','Matching sets at a gentler price, ready to treat yourself or someone you love.'),
'gallery/index.html':('Gallery | Triple Luxuries','/og/gallery.jpg','A closer look at pieces crocheted and sewn by three sisters in Abuja.'),
'story/index.html':('Our Story | Triple Luxuries','/og/story.jpg','Meet the three sisters behind Triple Luxuries and the love stitched into every piece.'),
'contact/index.html':('Contact and Delivery | Triple Luxuries','/og/contact.jpg','Order on WhatsApp and find out about delivery within Abuja.'),
'product/index.html':('Product | Triple Luxuries','/og-default.png','A handmade piece from Triple Luxuries, made with love in Abuja.')}
STRIP=r'<title>.*?</title>|<meta (?:name="(?:description|twitter:[^"]*)"|property="og:[^"]*")[^>]*>|<link rel="canonical"[^>]*>'
for f in list(P)+glob.glob('product/*/index.html'):
    s=open(f,encoding='utf-8').read()
    if f in P:title,img,desc=P[f];kind='website'
    else:
        title=html.unescape(re.search(r'<title>(.*?)</title>',s).group(1))
        desc=html.unescape(re.findall(r'<meta name="description" content="([^"]*)"',s)[-1]);img='/og-default.png';kind='product'
    url=SITE+('/'+f[:-len('index.html')]).rstrip('/') if f!='index.html' else SITE+'/'
    e=lambda v:html.escape(v,quote=True)
    tags=f'<title>{e(title)}</title><meta name="description" content="{e(desc)}"><link rel="canonical" href="{url}">'
    for k,v in [('site_name','Triple Luxuries'),('type',kind),('title',title),('description',desc),('url',url),('image',SITE+img+'?v=4'),('image:width','1200'),('image:height','630'),('image:alt',title),('locale','en_NG')]:tags+=f'<meta property="og:{k}" content="{e(v)}">'
    tags+='<meta name="twitter:card" content="summary_large_image">'
    i=s.index('<title>');s=s[:i]+'\0'+s[i:];s=re.sub(STRIP,'',s,flags=re.S).replace('\0',tags)
    open(f,'w',encoding='utf-8').write(s)
print('meta written')
