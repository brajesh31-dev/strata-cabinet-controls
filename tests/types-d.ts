import 'strata-cabinet-controls/strata-fraction-lathe';
import 'strata-cabinet-controls/strata-balance-beam';
import 'strata-cabinet-controls/strata-calendar-wheel';
import 'strata-cabinet-controls/strata-proof-rewind';
import 'strata-cabinet-controls/strata-label-grid';
import 'strata-cabinet-controls/strata-sample-histogram';
const ratio=document.createElement('strata-fraction-lathe');ratio.value=[12,18];const reduced:[number,number]=ratio.reduced;const native:boolean=ratio.matches('strata-fraction-lathe');
ratio.addEventListener('input',function(e:Event){const v:[number,number]=this.value;void v;void e});
const balance=document.createElement('strata-balance-beam');balance.value={samples:[20,80],weights:[1,3]};const mean:number|null=balance.mean;
const calendar=document.createElement('strata-calendar-wheel');calendar.value='2028-02-29';const date:string=calendar.value;
const history=document.createElement('strata-proof-rewind');history.draft='Sample';const saved:boolean=history.commit();const undone:boolean=history.undo();const restored:boolean=history.redo();const length:number=history.historyLength;
const grid=document.createElement('strata-label-grid');grid.value={columns:3,gap:8};const css:string=grid.layoutCss;
const histogram=document.createElement('strata-sample-histogram');histogram.value=[0,5,9];const counts:[number,number,number]=histogram.counts;
// @ts-expect-error tuple must have two values
ratio.value=[3];
// @ts-expect-error weighted mean read-only
balance.mean=12;
// @ts-expect-error date must be a string
calendar.value=123;
// @ts-expect-error history metadata is read-only
history.historyIndex=0;
// @ts-expect-error missing grid gap
grid.value={columns:2};
// @ts-expect-error counts read-only
histogram.counts=[1,2,3];
void [reduced,native,mean,date,saved,undone,restored,length,css,counts];
