import json,subprocess
from PIL import Image,ImageDraw,ImageFont
from pathlib import Path
Path('public/share').mkdir(exist_ok=True)
data=subprocess.check_output(['node','--input-type=module','-e',"""import {pages} from './lib/catalog.mjs';import {metadata} from './lib/search.mjs';console.log(JSON.stringify(pages.map(p=>[metadata(p),p.inputs?'Interactive calculator':p.tool?'Practical guide':'Health library'])))"""])
def font(n):return ImageFont.truetype('LiberationSerif-Regular.ttf',n)
for meta,kind in json.loads(data):
 im=Image.new('RGB',(1200,630),'#e3f4e8');d=ImageDraw.Draw(im)
 d.ellipse((890,-350,1510,270),fill='#cef395')
 d.rounded_rectangle((68,61,136,129),15,fill='#096356')
 d.line([(76,96),(91,96),(98,78),(108,113),(115,96),(128,96)],fill='#d3f99a',width=4)
 d.text((156,68),'HealthCalcPro',font=font(42),fill='#103f39')
 lines=[''];f=font(76)
 for word in meta['title'].split(' | HealthCalcPro')[0].split():
  if d.textlength(lines[-1]+' '+word,font=f)>1040:lines.append('')
  lines[-1]=(lines[-1]+' '+word).strip()
 assert len(lines)<=4
 d.multiline_text((68,325-43*len(lines)),'\n'.join(lines),font=f,fill='#103f39',spacing=9)
 d.text((72,517),kind+'   /   healthcalcpro.netlify.app',font=font(34),fill='#086356')
 im.save('public'+meta['image'],quality=88,optimize=True)
