// Type-only declarations for the actual native custom element; importing JS registers the tag.
export type StrataOrientation = 0 | 90 | 180 | 270;
export interface StrataCastRotationUserEventMap {
  change: Event;
}
export interface StrataCastRotationElement extends HTMLElement {
  get value(): StrataOrientation;
  set value(value: number);
  addEventListener<K extends keyof StrataCastRotationUserEventMap>(type: K, listener: (this: StrataCastRotationElement, ev: StrataCastRotationUserEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener<K extends keyof StrataCastRotationUserEventMap>(type: K, listener: (this: StrataCastRotationElement, ev: StrataCastRotationUserEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}
declare global { interface HTMLElementTagNameMap { "strata-cast-rotation": StrataCastRotationElement; } }
