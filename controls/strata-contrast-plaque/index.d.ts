// Type-only native element contract. JS registers this exact tag.
export interface StrataContrastPlaqueElement extends HTMLElement { value:{a:string;b:string}; readonly ratio:number; }
declare global {interface HTMLElementTagNameMap {"strata-contrast-plaque":StrataContrastPlaqueElement}}
