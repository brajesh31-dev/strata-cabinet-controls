// Type-only native element contract. JS registers this exact tag.
export interface StrataIntervalMergeRackElement extends HTMLElement { value:[number,number][]; readonly merged:[number,number][]; readonly coveredLength:number; }
declare global {interface HTMLElementTagNameMap {"strata-interval-merge-rack":StrataIntervalMergeRackElement}}
