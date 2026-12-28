import 'strata-cabinet-controls/strata-span';
import 'strata-cabinet-controls/strata-cast-comparator';
import 'strata-cabinet-controls/strata-specimen-drawers';
import 'strata-cabinet-controls/strata-inspection-loupe';
import 'strata-cabinet-controls/strata-cabinet-index';
import 'strata-cabinet-controls/strata-preservation-grade';
import type { StrataSpanValue } from 'strata-cabinet-controls/strata-span';
import type { StrataSpecimenOrder } from 'strata-cabinet-controls/strata-specimen-drawers';
const span=document.createElement('strata-span');
const interval:StrataSpanValue=[1,4];span.value=interval;
span.addEventListener('input', function(ev:Event){const v:StrataSpanValue=this.value;void v;void ev});
const compare=document.createElement('strata-cast-comparator');compare.value=[35,60];const delta:number=compare.difference;
const tray=document.createElement('strata-specimen-drawers');const order:StrataSpecimenOrder=['Slate','Spiral','Medal'];tray.value=order;
tray.addEventListener('change',function(ev:Event){const v:StrataSpecimenOrder=this.value;void ev;void v});
const lens=document.createElement('strata-inspection-loupe');lens.value={zoom:2,x:10,y:80};const x:number=lens.value.x;
const cabinet=document.createElement('strata-cabinet-index');cabinet.value=null;cabinet.value=2;const selected:0|1|2|3|null=cabinet.value;
const grade=document.createElement('strata-preservation-grade');grade.value=6;const normalized:0|1|2|3|4|5=grade.value;
span.addEventListener('focus',e=>void e.relatedTarget);
// @ts-expect-error invalid array shape
span.value=[1];
// @ts-expect-error read-only computed value
compare.difference=0;
// @ts-expect-error unknown specimen
tray.value=['Spiral','Slate','Unknown'];
// @ts-expect-error missing coordinate
lens.value={zoom:2,x:50};
// @ts-expect-error invalid cabinet index
cabinet.value=7;
// @ts-expect-error non-number grade
grade.value='3';
void [delta,x,selected,normalized];
