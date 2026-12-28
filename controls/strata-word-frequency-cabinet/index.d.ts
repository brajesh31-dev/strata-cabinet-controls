// Exact native custom-element type-only contract; standalone JS registers this tag.
export interface StrataWordFrequencyCabinetElement extends HTMLElement { value:{text:string;mode:"fold"|"literal"}; readonly frequencies:{token:string;count:number}[]; }
declare global {interface HTMLElementTagNameMap {"strata-word-frequency-cabinet":StrataWordFrequencyCabinetElement}}
