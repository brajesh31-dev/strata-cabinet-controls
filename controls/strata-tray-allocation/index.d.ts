// Type-only declarations for the actual native custom element; importing JS registers the tag.
export type StrataAllocation = [number, number, number];
export interface StrataTrayAllocationUserEventMap {
  change: Event;
}
export interface StrataTrayAllocationElement extends HTMLElement {
  value: StrataAllocation;
  addEventListener<K extends keyof StrataTrayAllocationUserEventMap>(type: K, listener: (this: StrataTrayAllocationElement, ev: StrataTrayAllocationUserEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener<K extends keyof StrataTrayAllocationUserEventMap>(type: K, listener: (this: StrataTrayAllocationElement, ev: StrataTrayAllocationUserEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}
declare global { interface HTMLElementTagNameMap { "strata-tray-allocation": StrataTrayAllocationElement; } }
