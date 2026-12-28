// Exact native custom-element type-only contract; standalone JS registers this tag.
export interface StrataCaseProofStampElement extends HTMLElement { value:{text:string;mode:"literal"|"upper"|"lower"}; readonly proofText:string; }
declare global {interface HTMLElementTagNameMap {"strata-case-proof-stamp":StrataCaseProofStampElement}}
