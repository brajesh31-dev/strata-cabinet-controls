import 'strata-cabinet-controls/strata-relief-wipe';
import 'strata-cabinet-controls/strata-inspection-timer';
import 'strata-cabinet-controls/strata-pocket-matrix';
import 'strata-cabinet-controls/strata-tag-rack';
import 'strata-cabinet-controls/strata-set-tray';
import 'strata-cabinet-controls/strata-clay-hue-dial';
const wipe=document.createElement('strata-relief-wipe');wipe.value=75;const native:boolean=wipe.matches('strata-relief-wipe');
wipe.addEventListener('input',function(e:Event){const v:number=this.value;void v;void e});
const timer=document.createElement('strata-inspection-timer');timer.value=20;timer.start();timer.pause();const remaining:number=timer.remaining;const running:boolean=timer.running;
const matrix=document.createElement('strata-pocket-matrix');matrix.value=[0,3,8];
const rack=document.createElement('strata-tag-rack');rack.value=['Cast'];rack.draft='Slate';
const tray=document.createElement('strata-set-tray');tray.value={left:['Cast'],right:['Slate'],mode:'union'};const result:string[]=tray.result;
const dial=document.createElement('strata-clay-hue-dial');dial.value={hue:80,saturation:30};const swatch:string=dial.cssColor;
// @ts-expect-error invalid wipe value
wipe.value='75';
// @ts-expect-error remaining read-only
timer.remaining=5;
// @ts-expect-error invalid pocket index
matrix.value=[9];
// @ts-expect-error invalid tag type
rack.value=[1];
// @ts-expect-error invalid set operation
tray.value={left:['Cast'],right:['Slate'],mode:'symmetric'};
// @ts-expect-error CSS color read-only
dial.cssColor='red';
void [native,remaining,running,result,swatch];
