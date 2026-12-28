// Type-only declarations for the actual native element; importing the JS registers its tag.
export interface StrataLensValue { zoom: number; x: number; y: number; }
export interface StrataInspectionLoupeUserEventMap {
  input: Event;
  change: Event;
}
export interface StrataInspectionLoupeElement extends HTMLElement {
  value: StrataLensValue;
  addEventListener<K extends keyof StrataInspectionLoupeUserEventMap>(type: K, listener: (this: StrataInspectionLoupeElement, ev: StrataInspectionLoupeUserEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener<K extends keyof StrataInspectionLoupeUserEventMap>(type: K, listener: (this: StrataInspectionLoupeElement, ev: StrataInspectionLoupeUserEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}
declare global { interface HTMLElementTagNameMap { "strata-inspection-loupe": StrataInspectionLoupeElement; } }
