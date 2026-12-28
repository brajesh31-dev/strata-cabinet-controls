// Type-only declaration for the actual native tag, not a constructor export.
export type StrataReliefSplit = number;
export interface StrataReliefWipeUserEventMap {
  input: Event;
  change: Event;
}
export interface StrataReliefWipeElement extends HTMLElement {
  value: StrataReliefSplit;
  addEventListener<K extends keyof StrataReliefWipeUserEventMap>(type: K, listener: (this: StrataReliefWipeElement, ev: StrataReliefWipeUserEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener<K extends keyof StrataReliefWipeUserEventMap>(type: K, listener: (this: StrataReliefWipeElement, ev: StrataReliefWipeUserEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}
declare global { interface HTMLElementTagNameMap { "strata-relief-wipe": StrataReliefWipeElement; } }
