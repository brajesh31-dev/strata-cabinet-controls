import 'strata-cabinet-controls/strata-register-stamp';
import 'strata-cabinet-controls/strata-cast-rotation';
import 'strata-cabinet-controls/strata-tray-allocation';
import 'strata-cabinet-controls/strata-specimen-ledger';
import 'strata-cabinet-controls/strata-folio-sequence';
import 'strata-cabinet-controls/strata-proof-compare';
import type {StrataLedgerRecord} from 'strata-cabinet-controls/strata-specimen-ledger';
const stamp=document.createElement('strata-register-stamp');stamp.draft='Sample';stamp.value='Sample';const commit:string|null=stamp.value;stamp.addEventListener('input',function(e:Event){const draft:string=this.draft;void draft;void e});
const rotor=document.createElement('strata-cast-rotation');rotor.value=-90;const angle:0|90|180|270=rotor.value;
const tray=document.createElement('strata-tray-allocation');tray.value=[4,3,5];const total:number=tray.value.reduce((a,b)=>a+b,0);
const ledger=document.createElement('strata-specimen-ledger');ledger.records=[{label:'Sample A',quantity:2}];ledger.value={query:'sample',sort:'count',page:1};const matchingRecords:StrataLedgerRecord[]=ledger.matchingRecords;
const nativeMatch:boolean=ledger.matches("strata-specimen-ledger");
const folio=document.createElement('strata-folio-sequence');folio.value=3;const next:'Index'|'Compare'|'Note'|'Review'|null=folio.next;
const proof=document.createElement('strata-proof-compare');proof.value={left:'A',right:'a',mode:'fold'};const matched:boolean=proof.matched;
// @ts-expect-error invalid stamp type
stamp.value=2;
// @ts-expect-error invalid rotor type
rotor.value='90';
// @ts-expect-error allocation needs three entries
tray.value=[12,0];
// @ts-expect-error ledger quantity numeric
ledger.records=[{label:'Sample',quantity:'2'}];
// @ts-expect-error computed next is readonly
folio.next='Index';
// @ts-expect-error invalid comparison mode
proof.value={left:'a',right:'a',mode:'substring'};
// @ts-expect-error computed matching records are readonly
ledger.matchingRecords=[];
void [commit,angle,total,matchingRecords,nativeMatch,next,matched];
