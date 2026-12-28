// Exact native custom-element type-only contract; standalone JS registers this tag.
export interface StrataStateWheelAutomatonElement extends HTMLElement { value:{word:string;step:number}; readonly trace:number[]; readonly currentState:number; }
declare global {interface HTMLElementTagNameMap {"strata-state-wheel-automaton":StrataStateWheelAutomatonElement}}
