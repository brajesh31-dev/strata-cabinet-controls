"""Read-only exact original crop validation; no background mutation."""
from pathlib import Path
from PIL import Image
import hashlib,json
root=Path(__file__).resolve().parents[2]
ledger=json.loads((root/'provenance/folio-b/lineage.json').read_text())
source=root/ledger['source']
assert hashlib.sha256(source.read_bytes()).hexdigest()==ledger['sourceSha256']
atlas=Image.open(source).convert('RGBA')
assert atlas.getchannel('A').histogram()[0]==ledger['fullyTransparentPixels']
for row in ledger['assets']:
    file=root/row['asset']
    assert hashlib.sha256(file.read_bytes()).hexdigest()==row['sha256']
    expected=atlas.crop(tuple(row['source_crop']))
    actual=Image.open(file).convert('RGBA')
    assert actual.size==expected.size
    assert actual.tobytes()==expected.tobytes(), file
print('All ten original lossless WebP decoded RGBA regions exactly equal their documented atlas crop.')
