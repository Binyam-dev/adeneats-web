/**
 * Pure helpers behind the site's interaction effects. Kept free of React and
 * the DOM so the rules (how far things move, when motion stops) are testable
 * with `node --test`.
 */

/** Longest a self-starting animation may run. WCAG 2.2.2 needs a pause
 * control for anything longer than 5 seconds, so we stop before that. */
export const AUTO_MOTION_LIMIT_MS = 5000;

/** Feedback must start within 400 ms or the page feels broken. */
export const RESPONSE_BUDGET_MS = 400;

/**
 * The words a split-flap headline shows, in order, trimmed so the whole run
 * (one flip per step) ends inside the auto-motion limit. Always includes the
 * first word, and ends on it so the resting state matches the reduced-motion
 * and no-JS state.
 */
export function splitFlapSequence(
  words: readonly string[],
  stepMs: number,
  limitMs: number = AUTO_MOTION_LIMIT_MS,
): string[] {
  const unique = Array.from(new Set(words.map((word) => word.trim()).filter(Boolean)));
  if (unique.length === 0) return [];
  if (unique.length === 1 || stepMs <= 0) return [unique[0]];
  // n words + the return to the first = n flips; keep n * stepMs < limit.
  const maxFlips = Math.max(1, Math.floor((limitMs - 1) / stepMs));
  const shown = unique.slice(0, Math.min(unique.length, maxFlips));
  return shown.length > 1 ? [...shown, shown[0]] : shown;
}

/**
 * Offset for a magnetic element: it leans toward the pointer, proportional to
 * how far the pointer is from its centre, capped at `max` pixels on each axis.
 */
export function magneticOffset(
  pointer: { x: number; y: number },
  rect: { left: number; top: number; width: number; height: number },
  strength: number,
  max: number,
): { x: number; y: number } {
  if (rect.width <= 0 || rect.height <= 0) return { x: 0, y: 0 };
  const dx = pointer.x - (rect.left + rect.width / 2);
  const dy = pointer.y - (rect.top + rect.height / 2);
  const clamp = (value: number) => {
    const limited = Math.max(-max, Math.min(max, value));
    return Object.is(limited, -0) ? 0 : limited;
  };
  return { x: clamp(dx * strength), y: clamp(dy * strength) };
}
