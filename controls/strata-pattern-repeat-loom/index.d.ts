// Native element type-only contract. JS registers exact tag.
export interface StrataPatternRepeatLoomElement extends HTMLElement { value:{columns:number;rows:number;mode:"straight"|"stagger"|"mirror"}; readonly tileCount:number; }
declare global {interface HTMLElementTagNameMap {"strata-pattern-repeat-loom":StrataPatternRepeatLoomElement}}
