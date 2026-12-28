// Native custom-element type-only contract; exact standalone JS registers this tag.
export interface StrataBrushMosaicSlateElement extends HTMLElement { value:{cells:(0|1|2|3)[];brush:0|1|2|3}; readonly canUndo:boolean; readonly toneCounts:number[]; undo():boolean; }
declare global {interface HTMLElementTagNameMap {"strata-brush-mosaic-slate":StrataBrushMosaicSlateElement}}
