// Native element type-only contract. JS registers exact tag.
export interface StrataMedianBeadRackElement extends HTMLElement { value:number[]; readonly sorted:number[]; readonly median:number|null; }
declare global {interface HTMLElementTagNameMap {"strata-median-bead-rack":StrataMedianBeadRackElement}}
