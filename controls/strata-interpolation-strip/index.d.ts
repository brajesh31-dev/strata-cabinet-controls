// Native element type-only contract. JS registers exact tag.
export interface StrataInterpolationStripElement extends HTMLElement { value:{a:number;b:number;c:number;query:number}; readonly interpolated:number; }
declare global {interface HTMLElementTagNameMap {"strata-interpolation-strip":StrataInterpolationStripElement}}
