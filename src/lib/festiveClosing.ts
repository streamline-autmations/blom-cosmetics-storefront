// Festive closure, December 2026. South Africa is UTC+2 all year (no daylight saving).
export const CLOSING_STARTS = Date.parse('2026-12-20T00:00:00+02:00');
export const REOPENS = Date.parse('2026-12-29T00:00:00+02:00');

/** 'before' until the shop closes, 'closed' while it is closed, null once it has re-opened. */
export type ClosingPhase = 'before' | 'closed' | null;

export const closingPhase = (now: number = Date.now()): ClosingPhase =>
  now >= REOPENS ? null : now >= CLOSING_STARTS ? 'closed' : 'before';
