// Native tag type-only contract. Standalone JS registers the element.
export interface StrataRunLengthSpoolElement extends HTMLElement { value:{text:string;index:number}; readonly runs:{symbol:string;count:number}[]; readonly decodedText:string; }
declare global {interface HTMLElementTagNameMap {"strata-run-length-spool":StrataRunLengthSpoolElement}}
