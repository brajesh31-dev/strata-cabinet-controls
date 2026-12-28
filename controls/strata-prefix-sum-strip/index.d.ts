// Exact native custom-element type-only contract; standalone JS registers this tag.
export interface StrataPrefixSumStripElement extends HTMLElement { value:{start:number;end:number}; readonly prefixTotals:number[]; readonly rangeSum:number; }
declare global {interface HTMLElementTagNameMap {"strata-prefix-sum-strip":StrataPrefixSumStripElement}}
