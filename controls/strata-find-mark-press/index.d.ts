// Exact native custom-element type-only contract; standalone JS registers this tag.
export interface StrataFindMarkPressElement extends HTMLElement { value:{text:string;query:string;index:number}; readonly matchOffsets:number[]; readonly selectedOffset:number|null; }
declare global {interface HTMLElementTagNameMap {"strata-find-mark-press":StrataFindMarkPressElement}}
