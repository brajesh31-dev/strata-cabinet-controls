// Exact native custom-element type-only contract; standalone JS registers this tag.
export interface StrataStableMergeSpliceElement extends HTMLElement { value:{step:number}; readonly trace:{leftUsed:number;rightUsed:number;output:{from:"left"|"right";index:number;value:number}[]}; }
declare global {interface HTMLElementTagNameMap {"strata-stable-merge-splice":StrataStableMergeSpliceElement}}
