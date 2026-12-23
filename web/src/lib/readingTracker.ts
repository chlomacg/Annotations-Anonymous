// Decides whether a change in scroll position looks like reading.

export const TUNING = {
  settleMs: 2_000, // scroll must be quiet this long before a position counts
  maxWaitMs: 10_000, // ...but sample at least this often during constant nudging
  maxWordsPerMinute: 600, // faster than this is skimming
  maxStepWords: 600, // farther than this in one step is a jump, however long it took
  confirmSteps: 2, // plausible steps in a row needed before saving
};

export type TrackerState = {
  position: { index: number; at: number } | null;
  streak: number;
};

export const initialTrackerState: TrackerState = { position: null, streak: 0 };

export function trackPosition(
  state: TrackerState,
  index: number,
  now: number,
  /** Words in paragraphs [from, to) */
  wordsBetween: (from: number, to: number) => number,
): { state: TrackerState; save: boolean } {
  const restart = { state: { position: { index, at: now }, streak: 0 }, save: false };
  const { position } = state;

  if (!position) return restart;
  if (index === position.index) return { state, save: false };

  if (index < position.index) {
    // A short look back keeps your place. A long one starts a new trail.
    const isShort = wordsBetween(index, position.index) <= TUNING.maxStepWords;
    return isShort ? { state, save: false } : restart;
  }

  const words = wordsBetween(position.index, index);
  const minimumMs = (words / TUNING.maxWordsPerMinute) * 60_000;
  if (words > TUNING.maxStepWords || now - position.at < minimumMs) return restart;

  const streak = state.streak + 1;
  return {
    state: { position: { index, at: now }, streak },
    save: streak >= TUNING.confirmSteps,
  };
}
