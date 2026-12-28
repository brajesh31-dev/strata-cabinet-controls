// Type-only declarations for the actual native element; importing the JS registers its tag.
export type StrataSpanValue = [lower: number, upper: number];
export interface StrataSpanUserEventMap {
  input: Event;
  change: Event;
}
export interface StrataSpanElement extends HTMLElement {
  value: StrataSpanValue;
  addEventListener<K extends keyof StrataSpanUserEventMap>(type: K, listener: (this: StrataSpanElement, ev: StrataSpanUserEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener<K extends keyof StrataSpanUserEventMap>(type: K, listener: (this: StrataSpanElement, ev: StrataSpanUserEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}
declare global { interface HTMLElementTagNameMap { "strata-span": StrataSpanElement; } }
