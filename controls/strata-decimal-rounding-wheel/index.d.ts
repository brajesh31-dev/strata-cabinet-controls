// Type-only native element contract. JS registers this exact tag.
export interface StrataDecimalRoundingWheelElement extends HTMLElement { value:{milli:number;precision:number;mode:"half-away"|"floor"|"ceil"}; readonly roundedText:string; }
declare global {interface HTMLElementTagNameMap {"strata-decimal-rounding-wheel":StrataDecimalRoundingWheelElement}}
