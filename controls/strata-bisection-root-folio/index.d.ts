// Exact native custom-element type-only contract; standalone JS registers this tag.
export interface StrataBisectionRootFolioElement extends HTMLElement { value:{target:number;step:number}; readonly interval:{low:number;high:number;mid:number}; }
declare global {interface HTMLElementTagNameMap {"strata-bisection-root-folio":StrataBisectionRootFolioElement}}
