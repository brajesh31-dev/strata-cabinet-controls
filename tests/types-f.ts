import type {StrataRegistrationPlateElement} from "../controls/strata-registration-plate/index.js";
const e0:StrataRegistrationPlateElement=document.createElement("strata-registration-plate");
e0.matches("strata-registration-plate");
import type {StrataIntervalMergeRackElement} from "../controls/strata-interval-merge-rack/index.js";
const e1:StrataIntervalMergeRackElement=document.createElement("strata-interval-merge-rack");
e1.matches("strata-interval-merge-rack");
import type {StrataContrastPlaqueElement} from "../controls/strata-contrast-plaque/index.js";
const e2:StrataContrastPlaqueElement=document.createElement("strata-contrast-plaque");
e2.matches("strata-contrast-plaque");
import type {StrataRadixDrumElement} from "../controls/strata-radix-drum/index.js";
const e3:StrataRadixDrumElement=document.createElement("strata-radix-drum");
e3.matches("strata-radix-drum");
import type {StrataDecimalRoundingWheelElement} from "../controls/strata-decimal-rounding-wheel/index.js";
const e4:StrataDecimalRoundingWheelElement=document.createElement("strata-decimal-rounding-wheel");
e4.matches("strata-decimal-rounding-wheel");
import type {StrataRuleCombElement} from "../controls/strata-rule-comb/index.js";
const e5:StrataRuleCombElement=document.createElement("strata-rule-comb");
e5.matches("strata-rule-comb");
e0.value={x:10,y:-5}; const error:number=e0.error;
e1.value=[[0,20],[10,30]]; const len:number=e1.coveredLength;
e2.value={a:"#ffffff",b:"#000000"}; const ratio:number=e2.ratio;
e3.value={integer:255,base:16}; const radix:string=e3.representation;
e4.value={milli:-1255,precision:2,mode:"half-away"}; const rounded:string=e4.roundedText;
e5.value={flags:[true,false,true],mode:"odd"}; const truth:boolean=e5.truth;
// @ts-expect-error unsupported radix
e3.value={integer:255,base:3};
// @ts-expect-error derived result is readonly
e5.truth=true;
// @ts-expect-error actual tuple must contain three booleans
e5.value={flags:[false,true],mode:"all"};
