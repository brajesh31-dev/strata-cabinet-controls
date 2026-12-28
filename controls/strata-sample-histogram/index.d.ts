// Type-only declaration for the native element; JS module registers the tag.
export type StrataSampleList = number[];
export interface StrataSampleHistogramUserEventMap {
  change: Event;
}
export interface StrataSampleHistogramElement extends HTMLElement {
  value: StrataSampleList;
  readonly counts: [number,number,number];
  addEventListener<K extends keyof StrataSampleHistogramUserEventMap>(type: K, listener: (this: StrataSampleHistogramElement, ev: StrataSampleHistogramUserEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener<K extends keyof StrataSampleHistogramUserEventMap>(type: K, listener: (this: StrataSampleHistogramElement, ev: StrataSampleHistogramUserEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}
declare global { interface HTMLElementTagNameMap { "strata-sample-histogram": StrataSampleHistogramElement; } }
