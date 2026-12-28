// Type-only native element contract. JS registers this exact tag.
export interface StrataRegistrationPlateElement extends HTMLElement { value:{x:number;y:number}; readonly error:number; }
declare global {interface HTMLElementTagNameMap {"strata-registration-plate":StrataRegistrationPlateElement}}
