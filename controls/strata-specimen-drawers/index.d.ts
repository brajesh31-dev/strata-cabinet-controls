// Type-only declarations for the actual native element; importing the JS registers its tag.
export type StrataSpecimen = "Spiral" | "Slate" | "Medal";
export type StrataSpecimenOrder = [StrataSpecimen, StrataSpecimen, StrataSpecimen];
export interface StrataSpecimenDrawersUserEventMap {
  change: Event;
}
export interface StrataSpecimenDrawersElement extends HTMLElement {
  value: StrataSpecimenOrder;
  addEventListener<K extends keyof StrataSpecimenDrawersUserEventMap>(type: K, listener: (this: StrataSpecimenDrawersElement, ev: StrataSpecimenDrawersUserEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener<K extends keyof StrataSpecimenDrawersUserEventMap>(type: K, listener: (this: StrataSpecimenDrawersElement, ev: StrataSpecimenDrawersUserEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}
declare global { interface HTMLElementTagNameMap { "strata-specimen-drawers": StrataSpecimenDrawersElement; } }
