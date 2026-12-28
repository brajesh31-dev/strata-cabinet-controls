import type {StrataSplitPaneFolioElement} from "../controls/strata-split-pane-folio/index.js";
const e0:StrataSplitPaneFolioElement=document.createElement("strata-split-pane-folio");
e0.matches("strata-split-pane-folio");
import type {StrataLayerStackTrayElement} from "../controls/strata-layer-stack-tray/index.js";
const e1:StrataLayerStackTrayElement=document.createElement("strata-layer-stack-tray");
e1.matches("strata-layer-stack-tray");
import type {StrataPivotLedgerElement} from "../controls/strata-pivot-ledger/index.js";
const e2:StrataPivotLedgerElement=document.createElement("strata-pivot-ledger");
e2.matches("strata-pivot-ledger");
import type {StrataFindMarkPressElement} from "../controls/strata-find-mark-press/index.js";
const e3:StrataFindMarkPressElement=document.createElement("strata-find-mark-press");
e3.matches("strata-find-mark-press");
import type {StrataDetentStepRailElement} from "../controls/strata-detent-step-rail/index.js";
const e4:StrataDetentStepRailElement=document.createElement("strata-detent-step-rail");
e4.matches("strata-detent-step-rail");
import type {StrataFrameRegisterElement} from "../controls/strata-frame-register/index.js";
const e5:StrataFrameRegisterElement=document.createElement("strata-frame-register");
e5.matches("strata-frame-register");
e0.value=50;e1.value={order:["fern","spiral","shell","rings"],selected:"shell"};const front=e1.frontLayer;e1.move(1);
e2.value={mode:"sum",scope:"first"};const total:number=e2.grandTotal;
e3.value={text:"a a",query:"a",index:1};const offsets:number[]=e3.matchOffsets;
e4.value={requested:53,step:10};const snapped:number=e4.snapped;
e5.value={frame:2,rate:4,loop:false};const playing:boolean=e5.playing;
// @ts-expect-error unsupported detent step
e4.value={requested:43,step:3};
// @ts-expect-error unsupported visual rate
e5.value={frame:0,rate:8,loop:false};
// @ts-expect-error derived offset readonly
e3.selectedOffset=1;
