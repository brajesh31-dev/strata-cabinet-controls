// Native custom-element type-only contract; exact standalone JS registers this tag.
export interface StrataGlyphSelectionRailElement extends HTMLElement { value:{text:string;start:number;end:number}; readonly selectedText:string; readonly selectionLength:number; }
declare global {interface HTMLElementTagNameMap {"strata-glyph-selection-rail":StrataGlyphSelectionRailElement}}
