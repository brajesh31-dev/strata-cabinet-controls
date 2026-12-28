// Type-only declaration for the actual native tag, not a constructor export.
export type StrataPocketIndex = 0|1|2|3|4|5|6|7|8;
export interface StrataPocketMatrixUserEventMap {
  change: Event;
}
export interface StrataPocketMatrixElement extends HTMLElement {
  value: StrataPocketIndex[];
  addEventListener<K extends keyof StrataPocketMatrixUserEventMap>(type: K, listener: (this: StrataPocketMatrixElement, ev: StrataPocketMatrixUserEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener<K extends keyof StrataPocketMatrixUserEventMap>(type: K, listener: (this: StrataPocketMatrixElement, ev: StrataPocketMatrixUserEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}
declare global { interface HTMLElementTagNameMap { "strata-pocket-matrix": StrataPocketMatrixElement; } }
