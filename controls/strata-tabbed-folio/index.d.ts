// Native tag type-only contract. Standalone JS registers the element.
export interface StrataTabbedFolioElement extends HTMLElement { value:0|1|2;  }
declare global {interface HTMLElementTagNameMap {"strata-tabbed-folio":StrataTabbedFolioElement}}
