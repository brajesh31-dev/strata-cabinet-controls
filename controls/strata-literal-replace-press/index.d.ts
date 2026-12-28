export interface StrataLiteralReplacePressElement extends HTMLElement { value:{text:string;find:string;replacement:string}; readonly matchCount:number; readonly canUndo:boolean; replaceAll():boolean; undo():boolean; }
declare global {interface HTMLElementTagNameMap {"strata-literal-replace-press":StrataLiteralReplacePressElement}}
