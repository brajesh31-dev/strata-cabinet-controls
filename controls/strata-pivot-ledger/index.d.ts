// Exact native custom-element type-only contract; standalone JS registers this tag.
export interface StrataPivotLedgerElement extends HTMLElement { value:{mode:"count"|"sum";scope:"all"|"first"|"second"}; readonly matrix:number[][]; readonly grandTotal:number; }
declare global {interface HTMLElementTagNameMap {"strata-pivot-ledger":StrataPivotLedgerElement}}
