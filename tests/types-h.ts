import type {StrataAspectFitCabinetElement} from "../controls/strata-aspect-fit-cabinet/index.js";
const e0:StrataAspectFitCabinetElement=document.createElement("strata-aspect-fit-cabinet");
e0.matches("strata-aspect-fit-cabinet");
import type {StrataGradientBridgeElement} from "../controls/strata-gradient-bridge/index.js";
const e1:StrataGradientBridgeElement=document.createElement("strata-gradient-bridge");
e1.matches("strata-gradient-bridge");
import type {StrataMatrixTransposeTrayElement} from "../controls/strata-matrix-transpose-tray/index.js";
const e2:StrataMatrixTransposeTrayElement=document.createElement("strata-matrix-transpose-tray");
e2.matches("strata-matrix-transpose-tray");
import type {StrataTabbedFolioElement} from "../controls/strata-tabbed-folio/index.js";
const e3:StrataTabbedFolioElement=document.createElement("strata-tabbed-folio");
e3.matches("strata-tabbed-folio");
import type {StrataRunLengthSpoolElement} from "../controls/strata-run-length-spool/index.js";
const e4:StrataRunLengthSpoolElement=document.createElement("strata-run-length-spool");
e4.matches("strata-run-length-spool");
import type {StrataTriangleAreaBoardElement} from "../controls/strata-triangle-area-board/index.js";
const e5:StrataTriangleAreaBoardElement=document.createElement("strata-triangle-area-board");
e5.matches("strata-triangle-area-board");
e0.value={width:60,height:45,mode:"contain"}; const fit:number|null=e0.fitScale;
e1.value={a:"#000000",b:"#ffffff",middle:40};const gradient:string=e1.cssGradient;
e2.value={rows:2,columns:3,cells:[1,2,3,4,5,6]};const changed:boolean=e2.transpose();
e3.value=2;e4.value={text:"AAAB",index:0};const decoded:string=e4.decodedText;
e5.value={points:[[0,0],[100,0],[0,100]],active:1};const area:number=e5.area;
// @ts-expect-error unsupported matrix dimensions
e2.value={rows:2,columns:2,cells:[1,2,3,4,5,6]};
// @ts-expect-error invalid tab index
e3.value=5;
// @ts-expect-error unsupported fit mode
e0.value={width:50,height:50,mode:"stretch"};
// @ts-expect-error derived area is readonly
e5.area=5;
