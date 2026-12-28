export interface StrataProofTextBudgetElement extends HTMLElement { value:{text:string;budget:number}; readonly codePointCount:number; readonly overBudget:boolean; }
declare global {interface HTMLElementTagNameMap {"strata-proof-text-budget":StrataProofTextBudgetElement}}
