// Exact native custom-element type-only contract; standalone JS registers this tag.
export interface StrataLayerStackTrayElement extends HTMLElement { value:{order:("fern"|"spiral"|"shell"|"rings")[];selected:"fern"|"spiral"|"shell"|"rings"}; readonly frontLayer:"fern"|"spiral"|"shell"|"rings"; move(delta:-1|1):boolean; bringFront():boolean; }
declare global {interface HTMLElementTagNameMap {"strata-layer-stack-tray":StrataLayerStackTrayElement}}
