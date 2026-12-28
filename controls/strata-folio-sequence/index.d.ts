// Type-only declarations for the actual native custom element; importing JS registers the tag.
export type StrataCompletion = 0 | 1 | 2 | 3 | 4;
export type StrataFolioLabel = "Index" | "Compare" | "Note" | "Review";
export interface StrataFolioSequenceUserEventMap {
  change: Event;
}
export interface StrataFolioSequenceElement extends HTMLElement {
  get value(): StrataCompletion;
  set value(value: number);
  readonly next: StrataFolioLabel | null;
  addEventListener<K extends keyof StrataFolioSequenceUserEventMap>(type: K, listener: (this: StrataFolioSequenceElement, ev: StrataFolioSequenceUserEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener<K extends keyof StrataFolioSequenceUserEventMap>(type: K, listener: (this: StrataFolioSequenceElement, ev: StrataFolioSequenceUserEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}
declare global { interface HTMLElementTagNameMap { "strata-folio-sequence": StrataFolioSequenceElement; } }
