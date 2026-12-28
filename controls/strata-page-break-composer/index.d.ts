// Exact native custom-element type-only contract; standalone JS registers this tag.
export interface StrataPageBreakComposerElement extends HTMLElement { value:{text:string;capacity:number;page:number}; readonly pages:string[]; readonly currentPage:string; }
declare global {interface HTMLElementTagNameMap {"strata-page-break-composer":StrataPageBreakComposerElement}}
