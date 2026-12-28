// Exact native custom-element type-only contract; standalone JS registers this tag.
export interface StrataPrefixTrieCabinetElement extends HTMLElement { value:{prefix:string}; readonly matchingWords:string[]; readonly nextBranches:{letter:string;count:number}[]; }
declare global {interface HTMLElementTagNameMap {"strata-prefix-trie-cabinet":StrataPrefixTrieCabinetElement}}
