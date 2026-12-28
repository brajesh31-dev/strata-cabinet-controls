// Type-only native element contract. JS registers this exact tag.
export interface StrataRadixDrumElement extends HTMLElement { value:{integer:number;base:2|8|10|16}; readonly representation:string; }
declare global {interface HTMLElementTagNameMap {"strata-radix-drum":StrataRadixDrumElement}}
