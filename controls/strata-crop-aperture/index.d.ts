// Native element type-only contract. JS registers exact tag.
export interface StrataCropApertureElement extends HTMLElement { value:{x:number;y:number;width:number;height:number}; readonly visibleArea:number; }
declare global {interface HTMLElementTagNameMap {"strata-crop-aperture":StrataCropApertureElement}}
