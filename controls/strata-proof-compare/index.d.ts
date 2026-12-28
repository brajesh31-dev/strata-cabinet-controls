// Type-only declarations for the actual native custom element; importing JS registers the tag.
export type StrataProofMode = "exact" | "fold";
export interface StrataProofState { left: string; right: string; mode: StrataProofMode; }
export interface StrataProofCompareUserEventMap {
  input: Event;
  change: Event;
}
export interface StrataProofCompareElement extends HTMLElement {
  value: StrataProofState;
  readonly matched: boolean;
  addEventListener<K extends keyof StrataProofCompareUserEventMap>(type: K, listener: (this: StrataProofCompareElement, ev: StrataProofCompareUserEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener<K extends keyof StrataProofCompareUserEventMap>(type: K, listener: (this: StrataProofCompareElement, ev: StrataProofCompareUserEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}
declare global { interface HTMLElementTagNameMap { "strata-proof-compare": StrataProofCompareElement; } }
