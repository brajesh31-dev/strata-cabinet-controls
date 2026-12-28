// Type-only declarations for the actual native element; importing the JS registers its tag.
export type StrataDrawerIndex = 0 | 1 | 2 | 3 | null;
export interface StrataCabinetIndexUserEventMap {
  change: Event;
}
export interface StrataCabinetIndexElement extends HTMLElement {
  value: StrataDrawerIndex;
  addEventListener<K extends keyof StrataCabinetIndexUserEventMap>(type: K, listener: (this: StrataCabinetIndexElement, ev: StrataCabinetIndexUserEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener<K extends keyof StrataCabinetIndexUserEventMap>(type: K, listener: (this: StrataCabinetIndexElement, ev: StrataCabinetIndexUserEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}
declare global { interface HTMLElementTagNameMap { "strata-cabinet-index": StrataCabinetIndexElement; } }
