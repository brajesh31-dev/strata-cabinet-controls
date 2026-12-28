import type {StrataCropApertureElement} from "../controls/strata-crop-aperture/index.js";
const e0:StrataCropApertureElement=document.createElement("strata-crop-aperture");
e0.matches("strata-crop-aperture");
import type {StrataMedianBeadRackElement} from "../controls/strata-median-bead-rack/index.js";
const e1:StrataMedianBeadRackElement=document.createElement("strata-median-bead-rack");
e1.matches("strata-median-bead-rack");
import type {StrataSplitFolioElement} from "../controls/strata-split-folio/index.js";
const e2:StrataSplitFolioElement=document.createElement("strata-split-folio");
e2.matches("strata-split-folio");
import type {StrataPatternRepeatLoomElement} from "../controls/strata-pattern-repeat-loom/index.js";
const e3:StrataPatternRepeatLoomElement=document.createElement("strata-pattern-repeat-loom");
e3.matches("strata-pattern-repeat-loom");
import type {StrataTreeSelectCabinetElement} from "../controls/strata-tree-select-cabinet/index.js";
const e4:StrataTreeSelectCabinetElement=document.createElement("strata-tree-select-cabinet");
e4.matches("strata-tree-select-cabinet");
import type {StrataInterpolationStripElement} from "../controls/strata-interpolation-strip/index.js";
const e5:StrataInterpolationStripElement=document.createElement("strata-interpolation-strip");
e5.matches("strata-interpolation-strip");
e0.value={x:10,y:15,width:40,height:40};const area:number=e0.visibleArea;
e1.value=[1,2,10];const median:number|null=e1.median;e2.value={text:"a|b",delimiter:"pipe",index:1};const piece:string=e2.selectedText;
e3.value={columns:2,rows:3,mode:"mirror"};const count:number=e3.tileCount;
e4.value=[true,false,false,true,true,false];const groups:("all"|"none"|"mixed")[]=e4.groupStates;
e5.value={a:10,b:25,c:70,query:45};const query:number=e5.interpolated;
// @ts-expect-error invalid group length
e4.value=[true,false];
// @ts-expect-error unsupported delimiter
e2.value={text:"a",delimiter:"regex",index:0};
// @ts-expect-error actual derived state is readonly
e3.tileCount=7;
