// Type-only declarations for the actual native element; importing the JS registers its tag.
export type StrataGrade = 0 | 1 | 2 | 3 | 4 | 5;
export interface StrataPreservationGradeUserEventMap {
  change: Event;
}
export interface StrataPreservationGradeElement extends HTMLElement {
  get value(): StrataGrade;
  set value(value: number);
  addEventListener<K extends keyof StrataPreservationGradeUserEventMap>(type: K, listener: (this: StrataPreservationGradeElement, ev: StrataPreservationGradeUserEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener<K extends keyof StrataPreservationGradeUserEventMap>(type: K, listener: (this: StrataPreservationGradeElement, ev: StrataPreservationGradeUserEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}
declare global { interface HTMLElementTagNameMap { "strata-preservation-grade": StrataPreservationGradeElement; } }
