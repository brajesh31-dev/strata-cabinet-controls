// Native tag type-only contract. Standalone JS registers the element.
export interface StrataTriangleAreaBoardElement extends HTMLElement { value:{points:[[number,number],[number,number],[number,number]];active:0|1|2}; readonly area:number; }
declare global {interface HTMLElementTagNameMap {"strata-triangle-area-board":StrataTriangleAreaBoardElement}}
