#!/usr/bin/env python3
"""Bakes the current admin-chosen hero photos into index.html so the homepage
shows the real Cloudinary photo on first paint -- no placeholder gradient,
no wasted preload, no waiting on the Firestore fetch that app.js does at runtime.

Run this any time you change a "Home photo" in the admin panel's Pages tab,
then commit and redeploy:
    python3 scripts/sync_hero.py

It reads settings/story from Firestore (the same doc admin.js writes to),
applies the same Cloudinary transform app.js uses at runtime, and rewrites
the four --img/data-img slots plus the <head> preload tag in index.html.
"""
import json, re, urllib.request

cfg = open('assets/js/config.js', encoding='utf-8').read()
PROJECT_ID = re.search(r"projectId:'([^']+)'", cfg).group(1)
FS = f'https://firestore.googleapis.com/v1/projects/{PROJECT_ID}/databases/(default)/documents/settings/story'
TRANSFORM = 'c_limit,w_1400,h_1800,f_auto,q_auto'

def cloud_url(u):
    return u.replace('/upload/', f'/upload/{TRANSFORM}/') if u else u

def main():
    with urllib.request.urlopen(FS) as r:
        doc = json.load(r)
    home_field = doc.get('fields', {}).get('home', {}).get('arrayValue', {}).get('values', [])
    home = [v.get('stringValue', '') for v in home_field] + ['', '', '', '']
    home = home[:4]
    urls = [cloud_url(u) for u in home]

    html = open('index.html', encoding='utf-8').read()

    # 1) Preload tag: same photo is used for both mobile (m-1) and desktop (strand-1),
    #    so one preload, no media-query split, pointed at the real URL.
    if urls[0]:
        html = re.sub(
            r'<link rel="preload" as="image"[^>]*>(?:<link rel="preload" as="image"[^>]*>)?',
            f'<link rel="preload" as="image" href="{urls[0]}" fetchpriority="high">',
            html, count=1)

    # 2) Desktop strands (always visible, no lazy-load)
    for i, key in enumerate(['strand-1', 'strand-2', 'strand-3']):
        if urls[i]:
            html = re.sub(
                rf'--img:url\([^)]*{re.escape(key)}[^)]*\)',
                f'--img:url("{urls[i]}")', html)

    # 3) Mobile slides: slide 0 gets --img (visible immediately) + data-img;
    #    slides 1-3 get data-img only, so hero.js still lazy-loads them on rotation.
    if urls[0]:
        html = html.replace(
            '--img:url(/assets/img/hero/m-1.jpg)" data-img="/assets/img/hero/m-1.jpg"',
            f'--img:url("{urls[0]}")" data-img="{urls[0]}"')
    for i, key in [(1, 'm-2'), (2, 'm-3'), (3, 'm-4')]:
        if urls[i]:
            html = html.replace(f'data-img="/assets/img/hero/{key}.jpg"', f'data-img="{urls[i]}"')

    open('index.html', 'w', encoding='utf-8').write(html)
    print('index.html updated with current hero photos:')
    for i, u in enumerate(urls):
        print(f'  [{i}] {u or "(empty slot)"}')

if __name__ == '__main__':
    main()
