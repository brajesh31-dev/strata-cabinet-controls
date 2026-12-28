// Native element type-only contract. JS registers exact tag.
export interface StrataTreeSelectCabinetElement extends HTMLElement { value:[boolean,boolean,boolean,boolean,boolean,boolean]; readonly groupStates:("none"|"mixed"|"all")[]; }
declare global {interface HTMLElementTagNameMap {"strata-tree-select-cabinet":StrataTreeSelectCabinetElement}}
