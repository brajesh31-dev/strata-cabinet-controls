// Type-only declaration for the actual native tag, not a constructor export.
export interface StrataHueValue { hue: number; saturation: number; }
export interface StrataClayHueDialUserEventMap {
  input: Event;
  change: Event;
}
export interface StrataClayHueDialElement extends HTMLElement {
  value: StrataHueValue;
  readonly cssColor: string;
  addEventListener<K extends keyof StrataClayHueDialUserEventMap>(type: K, listener: (this: StrataClayHueDialElement, ev: StrataClayHueDialUserEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener<K extends keyof StrataClayHueDialUserEventMap>(type: K, listener: (this: StrataClayHueDialElement, ev: StrataClayHueDialUserEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}
declare global { interface HTMLElementTagNameMap { "strata-clay-hue-dial": StrataClayHueDialElement; } }
