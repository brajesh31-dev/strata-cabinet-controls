import type {StrataPrefixSumStripElement} from "../controls/strata-prefix-sum-strip/index.js";
const e0:StrataPrefixSumStripElement=document.createElement("strata-prefix-sum-strip");
e0.matches("strata-prefix-sum-strip");
import type {StrataBracketBalanceFolioElement} from "../controls/strata-bracket-balance-folio/index.js";
const e1:StrataBracketBalanceFolioElement=document.createElement("strata-bracket-balance-folio");
e1.matches("strata-bracket-balance-folio");
import type {StrataWordFrequencyCabinetElement} from "../controls/strata-word-frequency-cabinet/index.js";
const e2:StrataWordFrequencyCabinetElement=document.createElement("strata-word-frequency-cabinet");
e2.matches("strata-word-frequency-cabinet");
import type {StrataPriorityQueueTrayElement} from "../controls/strata-priority-queue-tray/index.js";
const e3:StrataPriorityQueueTrayElement=document.createElement("strata-priority-queue-tray");
e3.matches("strata-priority-queue-tray");
import type {StrataJustificationBoardElement} from "../controls/strata-justification-board/index.js";
const e4:StrataJustificationBoardElement=document.createElement("strata-justification-board");
e4.matches("strata-justification-board");
import type {StrataDifferenceStairElement} from "../controls/strata-difference-stair/index.js";
const e5:StrataDifferenceStairElement=document.createElement("strata-difference-stair");
e5.matches("strata-difference-stair");
e0.value={start:0,end:7};const total:number=e0.rangeSum;const prefix:number[]=e0.prefixTotals;
e1.value={text:"([])"};const valid:boolean=e1.proof.valid;
e2.value={text:"a A b",mode:"fold"};const freq:number=e2.frequencies[0].count;
e3.value={entries:[{id:1,priority:2}],nextId:2,draft:0};e3.insert();const first=e3.extract();
e4.value={mode:"space-evenly"};e5.value={samples:[1,2,3,4]};const rows:number[][]=e5.rows;
// @ts-expect-error unsupported mode
e4.value={mode:"grid"};
// @ts-expect-error derived immutable property
e0.rangeSum=42;
// @ts-expect-error malformed queue entry
e3.value={entries:[{id:1,priority:"two"}],nextId:2,draft:0};
