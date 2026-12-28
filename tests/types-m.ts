import type {StrataBisectionRootFolioElement} from "../controls/strata-bisection-root-folio/index.js";
const e0:StrataBisectionRootFolioElement=document.createElement("strata-bisection-root-folio");
e0.matches("strata-bisection-root-folio");
import type {StrataPrefixTrieCabinetElement} from "../controls/strata-prefix-trie-cabinet/index.js";
const e1:StrataPrefixTrieCabinetElement=document.createElement("strata-prefix-trie-cabinet");
e1.matches("strata-prefix-trie-cabinet");
import type {StrataStableMergeSpliceElement} from "../controls/strata-stable-merge-splice/index.js";
const e2:StrataStableMergeSpliceElement=document.createElement("strata-stable-merge-splice");
e2.matches("strata-stable-merge-splice");
import type {StrataStateWheelAutomatonElement} from "../controls/strata-state-wheel-automaton/index.js";
const e3:StrataStateWheelAutomatonElement=document.createElement("strata-state-wheel-automaton");
e3.matches("strata-state-wheel-automaton");
e0.value={target:30,step:3};const low:number=e0.interval.low;
e1.value={prefix:"sl"};const words:string[]=e1.matchingWords;
e2.value={step:8};const from:"left"|"right"=e2.trace.output[0].from;
e3.value={word:"ABA",step:2};const state:number=e3.currentState;
// @ts-expect-error malformed target
e0.value={target:"30",step:3};
// @ts-expect-error derived immutable property
e3.currentState=2;
// @ts-expect-error invalid step type
e2.value={step:"3"};
