// Exact native custom-element type-only contract; standalone JS registers this tag.
export interface StrataBracketBalanceFolioElement extends HTMLElement { value:{text:string}; readonly proof:{valid:boolean;index:number|null;reason:"balanced"|"mismatch"|"unclosed";depth:number}; }
declare global {interface HTMLElementTagNameMap {"strata-bracket-balance-folio":StrataBracketBalanceFolioElement}}
