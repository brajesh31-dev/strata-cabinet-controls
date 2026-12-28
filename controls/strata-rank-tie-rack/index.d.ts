// Exact native custom-element type-only contract; standalone JS registers this tag.
export interface StrataRankTieRackElement extends HTMLElement { value:{scores:number[];rule:"competition"|"dense"}; readonly ranks:number[]; }
declare global {interface HTMLElementTagNameMap {"strata-rank-tie-rack":StrataRankTieRackElement}}
