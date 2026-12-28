export interface StrataInlayUnitRailElement extends HTMLElement { value:{amount:number;unit:"cm"|"in"}; readonly displayAmount:number; }
declare global {interface HTMLElementTagNameMap {"strata-inlay-unit-rail":StrataInlayUnitRailElement}}
