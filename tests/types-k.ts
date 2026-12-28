import type {StrataWordWrapProofElement} from "../controls/strata-word-wrap-proof/index.js";
const e0:StrataWordWrapProofElement=document.createElement("strata-word-wrap-proof");
e0.matches("strata-word-wrap-proof");
import type {StrataPageBreakComposerElement} from "../controls/strata-page-break-composer/index.js";
const e1:StrataPageBreakComposerElement=document.createElement("strata-page-break-composer");
e1.matches("strata-page-break-composer");
import type {StrataCaseProofStampElement} from "../controls/strata-case-proof-stamp/index.js";
const e2:StrataCaseProofStampElement=document.createElement("strata-case-proof-stamp");
e2.matches("strata-case-proof-stamp");
import type {StrataScaleCurveDialElement} from "../controls/strata-scale-curve-dial/index.js";
const e3:StrataScaleCurveDialElement=document.createElement("strata-scale-curve-dial");
e3.matches("strata-scale-curve-dial");
import type {StrataStencilKernelTrayElement} from "../controls/strata-stencil-kernel-tray/index.js";
const e4:StrataStencilKernelTrayElement=document.createElement("strata-stencil-kernel-tray");
e4.matches("strata-stencil-kernel-tray");
import type {StrataRankTieRackElement} from "../controls/strata-rank-tie-rack/index.js";
const e5:StrataRankTieRackElement=document.createElement("strata-rank-tie-rack");
e5.matches("strata-rank-tie-rack");
e0.value={width:45,mode:"pre-wrap",text:"local"};e1.value={text:"a b c",capacity:2,page:1};const pages:string[]=e1.pages;
e2.value={text:"ß",mode:"upper"};const proof:string=e2.proofText;
e3.value={input:50,curve:"square"};const mapped:number=e3.mapped;
e4.value={cell:4,kernel:"cross"};const sum:number=e4.sum;
e5.value={scores:[1,2,2,4],rule:"dense"};const ranks:number[]=e5.ranks;
// @ts-expect-error unsupported mode
e0.value={width:45,mode:"html",text:"local"};
// @ts-expect-error derived immutable property
e3.mapped=42;
// @ts-expect-error unsupported rule
e5.value={scores:[1,2,2,4],rule:"random"};
