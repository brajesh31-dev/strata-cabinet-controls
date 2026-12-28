from pathlib import Path
import json, hashlib, subprocess
from PIL import Image
ROOT=Path(__file__).resolve().parents[2]
import os
os.chdir(ROOT)
f=Path('provenance/folio-e/build.py')
s=f.read_text()
def section(start,next_,name,extras,css,markup):
 global s
 a=s.index("build('"+start+"'");b=s.index("build('"+next_+"'",a)
 part=s[a:b].splitlines()
 part[0]=part[0].replace('{},',extras+',')
 part[1]=repr(css)+','
 part[2]=repr(markup)+','
 s=s[:a]+'\n'.join(part)+'\n'+s[b:]
section('inlay-unit-rail','proof-text-budget','rail',"{'JAW':'rail-jaw'}",
'.jaw{position:absolute;top:10%;height:80%;width:15%;left:var(--x);object-fit:contain;z-index:2;transform:translateX(-50%);transition:left .28s cubic-bezier(.17,.76,.22,1.12);pointer-events:none}.direct{position:absolute;left:10%;top:20%;width:80%;height:60%;margin:0;opacity:.04;z-index:3;cursor:ew-resize;touch-action:none}.direct:focus-visible{opacity:.70}',
'<img class="jaw moving" src="${JAW}" alt=""><input class="direct" type="range" min="0" max="200" aria-label="Direct rail position">')
section('layered-fold','literal-replace-press','fold',"{'LID0':'fold-left-leaf','LID1':'fold-right-leaf'}",
'.panel{position:absolute;top:17%;width:37%;height:66%;z-index:2;background:#efe2c4;padding:8px;overflow:auto;overflow-wrap:anywhere;color:#523a25}.p0{left:11%}.p1{left:52%}.lid{position:absolute;top:11%;width:41%;height:80%;z-index:3;transform-origin:left center;padding:0;background:transparent;border:0;color:#fff8d9;transition:transform .35s cubic-bezier(.2,.73,.21,1.06);isolation:isolate}.lid img{display:block;width:100%;height:100%;object-fit:fill;pointer-events:none}.l0{left:9%}.l1{left:50%;transform-origin:right center}.l0[aria-expanded=true]{transform:perspective(360px) rotateY(-106deg)}.l1[aria-expanded=true]{transform:perspective(360px) rotateY(106deg)}',
'<div class="panel p0" id="left-panel"><slot name="left">Left sample</slot></div><div class="panel p1" id="right-panel"><slot name="right">Right sample</slot></div><button type="button" class="lid l0" aria-label="Left lid" aria-controls="left-panel"><img src="${LID0}" alt=""></button><button type="button" class="lid l1" aria-label="Right lid" aria-controls="right-panel"><img src="${LID1}" alt=""></button>')
section('literal-replace-press','type-sample-rail','press',"{'HEAD0':'press-head','HEAD1':'undo-head'}",
'.paper{position:absolute;top:52%;left:23%;width:54%;height:32%;z-index:1;background:#f3dfb4e8;padding:7px;overflow:auto;white-space:pre-wrap;overflow-wrap:anywhere;font:600 14px Georgia,serif}.press{position:absolute;top:13%;width:27%;height:42%;border:0;padding:0;background:transparent;transition:transform .24s cubic-bezier(.18,.8,.2,1.15);z-index:3;filter:drop-shadow(2px 4px 2px #21160777)}.press img{width:100%;height:100%;object-fit:contain;pointer-events:none}.apply{left:18%}.undo{right:18%}.press:active:not(:disabled){transform:translateY(14%)}.press[data-engaged]{transform:translateY(8%)}.tools textarea{max-width:100%;resize:vertical}',
'<div class="paper"></div><button type="button" class="press apply" aria-label="Press"><img src="${HEAD0}" alt=""></button><button type="button" class="press undo" aria-label="Undo"><img src="${HEAD1}" alt=""></button>')
s=s.replace("this.#q('.undo').disabled=this.#off||!this.canUndo;this.#q('output')","this.#q('.undo').disabled=this.#off||!this.canUndo;this.#q('.apply').toggleAttribute('data-engaged',this.canUndo);this.#q('output')")
f.write_text(s)
subprocess.run(['python',str(f)],check=True)
