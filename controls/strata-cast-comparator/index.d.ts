// Type-only declarations for the actual native element; importing the JS registers its tag.
export type StrataCastComparatorValue = [sampleA: number, sampleB: number];
export interface StrataCastComparatorUserEventMap {
  input: Event;
  change: Event;
}
export interface StrataCastComparatorElement extends HTMLElement {
  value: StrataCastComparatorValue;
  readonly difference: number;
  addEventListener<K extends keyof StrataCastComparatorUserEventMap>(type: K, listener: (this: StrataCastComparatorElement, ev: StrataCastComparatorUserEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener<K extends keyof StrataCastComparatorUserEventMap>(type: K, listener: (this: StrataCastComparatorElement, ev: StrataCastComparatorUserEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}
declare global { interface HTMLElementTagNameMap { "strata-cast-comparator": StrataCastComparatorElement; } }
