from pathlib import Path
from PIL import Image
import hashlib,json
ROOT=Path(__file__).resolve().parents[2]
count=0
for ledger in ['lineage.json','layer-lineage.json']:
    data=json.loads((ROOT/'provenance/folio-e'/ledger).read_text())
    src=ROOT/data['source']; assert hashlib.sha256(src.read_bytes()).hexdigest()==data['sourceSha256']
    raw=Image.open(src).convert('RGBA')
    for row in data['assets']:
        f=ROOT/row['asset']; assert hashlib.sha256(f.read_bytes()).hexdigest()==row['sha256']
        crop=raw.crop(row['box']); actual=Image.open(f).convert('RGBA')
        assert crop.size==actual.size and crop.tobytes()==actual.tobytes()
        count+=1
assert count==11
print('11 exact decoded RGBA crops checked against both original source PNGs')
