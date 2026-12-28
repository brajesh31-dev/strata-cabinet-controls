// Type-only declaration for the native element; JS module registers the tag.
export type StrataCivilDate = string;
export interface StrataCalendarWheelUserEventMap {
  change: Event;
}
export interface StrataCalendarWheelElement extends HTMLElement {
  value: StrataCivilDate;
  addEventListener<K extends keyof StrataCalendarWheelUserEventMap>(type: K, listener: (this: StrataCalendarWheelElement, ev: StrataCalendarWheelUserEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener<K extends keyof StrataCalendarWheelUserEventMap>(type: K, listener: (this: StrataCalendarWheelElement, ev: StrataCalendarWheelUserEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}
declare global { interface HTMLElementTagNameMap { "strata-calendar-wheel": StrataCalendarWheelElement; } }
