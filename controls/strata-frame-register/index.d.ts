// Exact native custom-element type-only contract; standalone JS registers this tag.
export interface StrataFrameRegisterElement extends HTMLElement { value:{frame:number;rate:1|2|4;loop:boolean}; readonly playing:boolean; play():boolean; pause():boolean; }
declare global {interface HTMLElementTagNameMap {"strata-frame-register":StrataFrameRegisterElement}}
