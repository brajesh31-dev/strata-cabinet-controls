// Exact native custom-element type-only contract; standalone JS registers this tag.
export interface StrataPriorityQueueTrayElement extends HTMLElement { value:{entries:{id:number;priority:number}[];nextId:number;draft:number}; readonly ordered:{id:number;priority:number}[]; insert():boolean; extract():{id:number;priority:number}|null; }
declare global {interface HTMLElementTagNameMap {"strata-priority-queue-tray":StrataPriorityQueueTrayElement}}
