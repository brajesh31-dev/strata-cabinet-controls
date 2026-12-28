// Type-only native element contract. JS registers this exact tag.
export interface StrataRuleCombElement extends HTMLElement { value:{flags:[boolean,boolean,boolean];mode:"all"|"any"|"odd"}; readonly truth:boolean; }
declare global {interface HTMLElementTagNameMap {"strata-rule-comb":StrataRuleCombElement}}
