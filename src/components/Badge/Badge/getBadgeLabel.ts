import { MAX_OVERFLOW_AT } from "./types";

/** The text of a badge, or `undefined` for a dot. */
export function getBadgeLabel(count?: number, overflowAt = MAX_OVERFLOW_AT) {
    if (count === undefined) return undefined;

    const limit = Math.min(overflowAt, MAX_OVERFLOW_AT);
    return count < limit ? String(count) : `${limit - 1}+`;
}
