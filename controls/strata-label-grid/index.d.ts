// Type-only declaration for the native element; JS module registers the tag.
export interface StrataGridLayout { columns: number; gap: number; }
export interface StrataLabelGridUserEventMap {
  input: Event;
  change: Event;
}
export interface StrataLabelGridElement extends HTMLElement {
  value: StrataGridLayout;
  readonly layoutCss: string;
  addEventListener<K extends keyof StrataLabelGridUserEventMap>(type: K, listener: (this: StrataLabelGridElement, ev: StrataLabelGridUserEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener<K extends keyof StrataLabelGridUserEventMap>(type: K, listener: (this: StrataLabelGridElement, ev: StrataLabelGridUserEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}
declare global { interface HTMLElementTagNameMap { "strata-label-grid": StrataLabelGridElement; } }
