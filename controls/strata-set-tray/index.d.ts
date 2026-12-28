// Type-only declaration for the actual native tag, not a constructor export.
export type StrataSetOperation = "union"|"intersection"|"difference";
export interface StrataSetTrayState { left: string[]; right: string[]; mode: StrataSetOperation; }
export interface StrataSetTrayUserEventMap {
  input: Event;
  change: Event;
}
export interface StrataSetTrayElement extends HTMLElement {
  value: StrataSetTrayState;
  readonly result: string[];
  addEventListener<K extends keyof StrataSetTrayUserEventMap>(type: K, listener: (this: StrataSetTrayElement, ev: StrataSetTrayUserEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener<K extends keyof StrataSetTrayUserEventMap>(type: K, listener: (this: StrataSetTrayElement, ev: StrataSetTrayUserEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}
declare global { interface HTMLElementTagNameMap { "strata-set-tray": StrataSetTrayElement; } }
