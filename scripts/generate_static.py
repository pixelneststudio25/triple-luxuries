#!/usr/bin/env python3
"""Generates real pages so no rewrite rules are needed: /product/<slug>/ and /shop/<room>/.
Run from the project root after changing assets/js/data.js:  python3 scripts/generate_static.py"""
import json,os,re,shutil,subprocess
os.makedirs('/tmp/_gen',exist_ok=True);shutil.copy('assets/js/data.js','/tmp/_gen/data.mjs');shutil.copy('assets/js/config.js','/tmp/_gen/config.js');shutil.copy('assets/js/samples.js','/tmp/_gen/samples.js');open('/tmp/_gen/package.json','w').write('{"type":"module"}')
js="import{dummy,rooms}from'/tmp/_gen/samples.js';console.log(JSON.stringify({p:dummy,r:Object.keys(rooms)}))"
d=json.loads(subprocess.check_output(['node','--input-type=module','-e',js],cwd='/tmp/_gen'))
def deepen(h):return h.replace('../assets/','../../assets/')
prod=open('product/index.html').read();shop=open('shop/index.html').read()
for r in d['r']:
    os.makedirs(f'shop/{r}',exist_ok=True);open(f'shop/{r}/index.html','w').write(deepen(shop))
for p in d['p']:
    os.makedirs(f"product/{p['slug']}",exist_ok=True)
    t=p['name'];price=f"₦{p['price']:,}";desc=f"{t}, {price}. Made for you in 3 to 5 days by three sisters in Abuja."
    h=deepen(prod)
    h=re.sub(r'<title>.*?</title>',f'<title>{t} | Triple Luxuries</title>',h)
    h=h.replace('<meta property="og:type" content="website">',f'<meta property="og:type" content="product"><meta property="og:title" content="{t} | Triple Luxuries"><meta property="og:description" content="{desc}"><meta name="description" content="{desc}">')
    open(f"product/{p['slug']}/index.html",'w').write(h)
print(len(d['p']),'product pages,',len(d['r']),'room pages')
subprocess.check_call(['python3','scripts/meta.py'])
