from pathlib import Path
import hashlib, re, html, json
from PIL import Image
from xml.etree import ElementTree as E
urls=[e.text for e in E.parse('out/sitemap.xml').findall('.//{*}loc')]
seen=set()
for url in urls:
 doc=Path('out'+url.split('netlify.app')[1]+'index.html').read_text()
 tags={k:html.unescape(v) for k,v in re.findall(r'<meta (?:name|property)="([^"]+)" content="([^"]*)"',doc)}
 assert tags['og:url']==url
 assert tags['og:title']==tags['twitter:title']==html.unescape(re.search('<title[^>]*>(.*?)</title>',doc)[1])
 assert tags['og:description']==tags['twitter:description']==tags['description']
 assert tags['og:image']==tags['twitter:image']==tags['og:image:secure_url']
 assert tags['og:image:alt']==tags['twitter:image:alt']==tags['og:title']
 assert tags['twitter:card']=='summary_large_image'
 image=Path('out'+tags['og:image'].split('netlify.app')[1])
 with Image.open(image) as pic:
  assert pic.size==(1200,630) and pic.format=='JPEG'
  pic.verify()
 key=hashlib.sha256(image.read_bytes()).digest()
 assert key not in seen,url
 seen.add(key)
print(len(seen),'unique JPEG previews with matching metadata')
