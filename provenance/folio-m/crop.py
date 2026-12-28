from pathlib import Path
from PIL import Image
import hashlib,json
ROOT=Path(__file__).resolve().parents[2]; HERE=Path(__file__).resolve().parent
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
sources=[];assets=[]
spec=[
 ('atlas-a.png',[('bisection-root-folio',(0,132,887,448)),('prefix-trie-cabinet',(891,0,1536,495)),('stable-merge-splice',(8,549,829,997)),('state-wheel-automaton',(829,488,1536,1024))]),
 ('atlas-b.png',[('bisect-left',(162,0,309,477)),('bisect-right',(523,191,940,397)),('trie-tab',(993,121,1515,395)),('merge-round',(16,505,479,984)),('merge-square',(499,502,961,976)),('state-disc',(983,464,1518,1002))])
]
for src,boxes in spec:
 p=HERE/src;im=Image.open(p).convert('RGBA');a=im.getchannel('A');assert im.size==(1536,1024) and a.histogram()[0]>10000,(src,a.getextrema(),a.histogram()[0])
 relative=str(p.relative_to(ROOT));sources.append({'source':relative,'sha256':sha(p),'size':list(im.size),'fullyTransparentPixels':a.histogram()[0]})
 for name,box in boxes:
  crop=im.crop(box);alpha=crop.getchannel('A');assert alpha.histogram()[0]>0 and alpha.getextrema()[1]>200,(name,alpha.getextrema())
  path=ROOT/'assets'/('strata-m-'+name+'.webp');crop.save(path,lossless=True,method=6,exact=True);assert Image.open(path).convert('RGBA').tobytes()==crop.tobytes()
  assets.append({'asset':str(path.relative_to(ROOT)),'source':relative,'box':list(box),'size':list(crop.size),'fullyTransparentPixels':alpha.histogram()[0],'alphaExtrema':list(alpha.getextrema()),'sha256':sha(path)})
(HERE/'lineage.json').write_text(json.dumps({'sources':sources,'assets':assets},indent=2)+'\n')
