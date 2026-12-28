// Type-only declaration for the actual native tag, not a constructor export.
export type StrataDurationSeconds = number;
export interface StrataInspectionTimerUserEventMap {
  input: Event;
  change: Event;
}
export interface StrataInspectionTimerElement extends HTMLElement {
  value: StrataDurationSeconds;
  readonly remaining: number;
  readonly running: boolean;
  start(): void;
  pause(): void;
  addEventListener<K extends keyof StrataInspectionTimerUserEventMap>(type: K, listener: (this: StrataInspectionTimerElement, ev: StrataInspectionTimerUserEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener<K extends keyof StrataInspectionTimerUserEventMap>(type: K, listener: (this: StrataInspectionTimerElement, ev: StrataInspectionTimerUserEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}
declare global { interface HTMLElementTagNameMap { "strata-inspection-timer": StrataInspectionTimerElement; } }
