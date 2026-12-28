// Exact native custom-element type-only contract; standalone JS registers this tag.
export interface StrataWordWrapProofElement extends HTMLElement { value:{width:number;mode:"normal"|"pre-wrap"|"pre";text:string};  }
declare global {interface HTMLElementTagNameMap {"strata-word-wrap-proof":StrataWordWrapProofElement}}
