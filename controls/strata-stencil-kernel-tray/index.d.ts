// Exact native custom-element type-only contract; standalone JS registers this tag.
export interface StrataStencilKernelTrayElement extends HTMLElement { value:{cell:number;kernel:"box"|"cross"|"center"}; readonly sum:number; }
declare global {interface HTMLElementTagNameMap {"strata-stencil-kernel-tray":StrataStencilKernelTrayElement}}
