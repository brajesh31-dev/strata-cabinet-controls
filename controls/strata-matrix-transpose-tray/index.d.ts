// Native tag type-only contract. Standalone JS registers the element.
export interface StrataMatrixTransposeTrayElement extends HTMLElement { value:({rows:2;columns:3}|{rows:3;columns:2}) & {cells:[number,number,number,number,number,number]}; transpose():boolean; }
declare global {interface HTMLElementTagNameMap {"strata-matrix-transpose-tray":StrataMatrixTransposeTrayElement}}
