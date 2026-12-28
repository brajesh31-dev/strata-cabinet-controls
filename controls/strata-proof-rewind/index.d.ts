// Type-only declaration for the native element; JS module registers the tag.
export type StrataProofSnapshot = string;
export interface StrataProofRewindUserEventMap {
  input: Event;
  change: Event;
}
export interface StrataProofRewindElement extends HTMLElement {
  value: StrataProofSnapshot;
  draft: string;
  readonly historyLength: number;
  readonly historyIndex: number;
  readonly canUndo: boolean;
  readonly canRedo: boolean;
  commit(): boolean;
  undo(): boolean;
  redo(): boolean;
  addEventListener<K extends keyof StrataProofRewindUserEventMap>(type: K, listener: (this: StrataProofRewindElement, ev: StrataProofRewindUserEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener<K extends keyof StrataProofRewindUserEventMap>(type: K, listener: (this: StrataProofRewindElement, ev: StrataProofRewindUserEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}
declare global { interface HTMLElementTagNameMap { "strata-proof-rewind": StrataProofRewindElement; } }
