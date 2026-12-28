// Exact native custom-element type-only contract; standalone JS registers this tag.
export interface StrataDetentStepRailElement extends HTMLElement { value:{requested:number;step:5|10|20|25}; readonly snapped:number; }
declare global {interface HTMLElementTagNameMap {"strata-detent-step-rail":StrataDetentStepRailElement}}
