import type {StrataScrollFolioElement} from "../controls/strata-scroll-folio/index.js";
const e0:StrataScrollFolioElement=document.createElement("strata-scroll-folio");
e0.matches("strata-scroll-folio");
import type {StrataBrushMosaicSlateElement} from "../controls/strata-brush-mosaic-slate/index.js";
const e1:StrataBrushMosaicSlateElement=document.createElement("strata-brush-mosaic-slate");
e1.matches("strata-brush-mosaic-slate");
import type {StrataDirectionProofBoardElement} from "../controls/strata-direction-proof-board/index.js";
const e2:StrataDirectionProofBoardElement=document.createElement("strata-direction-proof-board");
e2.matches("strata-direction-proof-board");
import type {StrataEditDistanceReelElement} from "../controls/strata-edit-distance-reel/index.js";
const e3:StrataEditDistanceReelElement=document.createElement("strata-edit-distance-reel");
e3.matches("strata-edit-distance-reel");
import type {StrataCellSpanCabinetElement} from "../controls/strata-cell-span-cabinet/index.js";
const e4:StrataCellSpanCabinetElement=document.createElement("strata-cell-span-cabinet");
e4.matches("strata-cell-span-cabinet");
import type {StrataGlyphSelectionRailElement} from "../controls/strata-glyph-selection-rail/index.js";
const e5:StrataGlyphSelectionRailElement=document.createElement("strata-glyph-selection-rail");
e5.matches("strata-glyph-selection-rail");
e0.value=50;
e1.value={cells:Array<0|1|2|3>(16).fill(0),brush:3};const canUndo:boolean=e1.canUndo;const changed:boolean=e1.undo();
e2.value={direction:"rtl",align:"end"};const marker:number=e2.markerPosition;
e3.value={left:"SLATE",right:"STATE"};const edits:number=e3.distance;
e4.value={row:1,column:1,rows:2,columns:2};const count:number=e4.tileCount;
e5.value={text:"Slate",start:1,end:3};const selected:string=e5.selectedText;
// @ts-expect-error unsupported alignment
e2.value={direction:"ltr",align:"diagonal"};
// @ts-expect-error invalid brush tone
e1.value={cells:[],brush:4};
// @ts-expect-error readonly derived selection
e5.selectedText="test";
