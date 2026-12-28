// Type-only declarations for the actual native custom element; importing JS registers the tag.
export type StrataStampValue = string | null;
export interface StrataRegisterStampUserEventMap {
  input: Event;
  change: Event;
}
export interface StrataRegisterStampElement extends HTMLElement {
  value: StrataStampValue;
  draft: string;
  addEventListener<K extends keyof StrataRegisterStampUserEventMap>(type: K, listener: (this: StrataRegisterStampElement, ev: StrataRegisterStampUserEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener<K extends keyof StrataRegisterStampUserEventMap>(type: K, listener: (this: StrataRegisterStampElement, ev: StrataRegisterStampUserEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}
declare global { interface HTMLElementTagNameMap { "strata-register-stamp": StrataRegisterStampElement; } }
