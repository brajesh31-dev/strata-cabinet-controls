// Exact native custom-element type-only contract; standalone JS registers this tag.
export interface StrataDifferenceStairElement extends HTMLElement { value:{samples:number[]}; readonly rows:number[][]; }
declare global {interface HTMLElementTagNameMap {"strata-difference-stair":StrataDifferenceStairElement}}
