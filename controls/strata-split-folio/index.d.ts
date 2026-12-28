// Native element type-only contract. JS registers exact tag.
export interface StrataSplitFolioElement extends HTMLElement { value:{text:string;delimiter:"pipe"|"comma"|"newline";index:number}; readonly segments:string[]; readonly selectedText:string; }
declare global {interface HTMLElementTagNameMap {"strata-split-folio":StrataSplitFolioElement}}
