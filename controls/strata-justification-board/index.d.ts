// Exact native custom-element type-only contract; standalone JS registers this tag.
export interface StrataJustificationBoardElement extends HTMLElement { value:{mode:"flex-start"|"center"|"flex-end"|"space-between"|"space-around"|"space-evenly"};  }
declare global {interface HTMLElementTagNameMap {"strata-justification-board":StrataJustificationBoardElement}}
