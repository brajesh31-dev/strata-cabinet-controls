// Exact native custom-element type-only contract; standalone JS registers this tag.
export interface StrataScaleCurveDialElement extends HTMLElement { value:{input:number;curve:"linear"|"square"|"root"}; readonly mapped:number; }
declare global {interface HTMLElementTagNameMap {"strata-scale-curve-dial":StrataScaleCurveDialElement}}
