// Type-only declaration for the native element; JS module registers the tag.
export interface StrataBalanceValue { samples: [number,number]; weights: [number,number]; }
export interface StrataBalanceBeamUserEventMap {
  input: Event;
  change: Event;
}
export interface StrataBalanceBeamElement extends HTMLElement {
  value: StrataBalanceValue;
  readonly mean: number|null;
  addEventListener<K extends keyof StrataBalanceBeamUserEventMap>(type: K, listener: (this: StrataBalanceBeamElement, ev: StrataBalanceBeamUserEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener<K extends keyof StrataBalanceBeamUserEventMap>(type: K, listener: (this: StrataBalanceBeamElement, ev: StrataBalanceBeamUserEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}
declare global { interface HTMLElementTagNameMap { "strata-balance-beam": StrataBalanceBeamElement; } }
