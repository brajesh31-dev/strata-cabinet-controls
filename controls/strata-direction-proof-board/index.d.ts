// Native custom-element type-only contract; exact standalone JS registers this tag.
export interface StrataDirectionProofBoardElement extends HTMLElement { value:{direction:"ltr"|"rtl";align:"start"|"center"|"end"|"justify"}; readonly markerPosition:number; }
declare global {interface HTMLElementTagNameMap {"strata-direction-proof-board":StrataDirectionProofBoardElement}}
