// Native custom-element type-only contract; exact standalone JS registers this tag.
export interface StrataCellSpanCabinetElement extends HTMLElement { value:{row:number;column:number;rows:number;columns:number}; readonly coveredCells:number; readonly tileCount:number; }
declare global {interface HTMLElementTagNameMap {"strata-cell-span-cabinet":StrataCellSpanCabinetElement}}
