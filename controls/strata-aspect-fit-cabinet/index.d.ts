// Native tag type-only contract. Standalone JS registers the element.
export interface StrataAspectFitCabinetElement extends HTMLElement { value:{width:number;height:number;mode:"contain"|"cover"}; readonly fitScale:number|null; }
declare global {interface HTMLElementTagNameMap {"strata-aspect-fit-cabinet":StrataAspectFitCabinetElement}}
