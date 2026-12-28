// Type-only declaration for the native element; JS module registers the tag.
export type StrataRatio = [number, number];
export interface StrataFractionLatheUserEventMap {
  input: Event;
  change: Event;
}
export interface StrataFractionLatheElement extends HTMLElement {
  value: StrataRatio;
  readonly reduced: StrataRatio;
  addEventListener<K extends keyof StrataFractionLatheUserEventMap>(type: K, listener: (this: StrataFractionLatheElement, ev: StrataFractionLatheUserEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener<K extends keyof StrataFractionLatheUserEventMap>(type: K, listener: (this: StrataFractionLatheElement, ev: StrataFractionLatheUserEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}
declare global { interface HTMLElementTagNameMap { "strata-fraction-lathe": StrataFractionLatheElement; } }
