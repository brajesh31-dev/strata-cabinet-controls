// Type-only declarations for the actual native custom element; importing JS registers the tag.
export interface StrataLedgerRecord { label: string; quantity: number; }
export type StrataLedgerSort = "original" | "name" | "count";
export interface StrataLedgerState { query: string; sort: StrataLedgerSort; page: number; }
export interface StrataSpecimenLedgerUserEventMap {
  input: Event;
  change: Event;
}
export interface StrataSpecimenLedgerElement extends HTMLElement {
  value: StrataLedgerState;
  records: StrataLedgerRecord[];
  readonly matchingRecords: StrataLedgerRecord[];
  addEventListener<K extends keyof StrataSpecimenLedgerUserEventMap>(type: K, listener: (this: StrataSpecimenLedgerElement, ev: StrataSpecimenLedgerUserEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener<K extends keyof StrataSpecimenLedgerUserEventMap>(type: K, listener: (this: StrataSpecimenLedgerElement, ev: StrataSpecimenLedgerUserEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}
declare global { interface HTMLElementTagNameMap { "strata-specimen-ledger": StrataSpecimenLedgerElement; } }
