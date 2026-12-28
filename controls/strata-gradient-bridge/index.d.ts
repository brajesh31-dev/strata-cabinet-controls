// Native tag type-only contract. Standalone JS registers the element.
export interface StrataGradientBridgeElement extends HTMLElement { value:{a:string;b:string;middle:number}; readonly middleColor:string; readonly cssGradient:string; }
declare global {interface HTMLElementTagNameMap {"strata-gradient-bridge":StrataGradientBridgeElement}}
