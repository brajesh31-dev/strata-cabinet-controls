// Native custom-element type-only contract; exact standalone JS registers this tag.
export interface StrataEditDistanceReelElement extends HTMLElement { value:{left:string;right:string}; readonly distance:number; }
declare global {interface HTMLElementTagNameMap {"strata-edit-distance-reel":StrataEditDistanceReelElement}}
