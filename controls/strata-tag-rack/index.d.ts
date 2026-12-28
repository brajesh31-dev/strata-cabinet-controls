// Type-only declaration for the actual native tag, not a constructor export.
export type StrataTagList = string[];
export interface StrataTagRackUserEventMap {
  input: Event;
  change: Event;
}
export interface StrataTagRackElement extends HTMLElement {
  value: StrataTagList;
  draft: string;
  addEventListener<K extends keyof StrataTagRackUserEventMap>(type: K, listener: (this: StrataTagRackElement, ev: StrataTagRackUserEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener<K extends keyof StrataTagRackUserEventMap>(type: K, listener: (this: StrataTagRackElement, ev: StrataTagRackUserEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}
declare global { interface HTMLElementTagNameMap { "strata-tag-rack": StrataTagRackElement; } }
