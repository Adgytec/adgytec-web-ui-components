/**
 * Formats a duration in seconds into a standard digital clock time string (`mm:ss` or `hh:mm:ss`).
 *
 * Non-finite, negative, or `NaN` values are safely clamped to zero (`"00:00"`).
 *
 * @param seconds - Duration or elapsed time in seconds.
 * @returns Formatted time string, formatted as `mm:ss` (e.g. `"03:45"`) or `hh:mm:ss` (e.g. `"01:15:30"`) when exceeding 1 hour.
 *
 * @example
 * ```ts
 * formatTime(45); // "00:45"
 * formatTime(125); // "02:05"
 * formatTime(3665); // "01:01:05"
 * formatTime(NaN); // "00:00"
 * ```
 */
export function formatTime(seconds: number): string {
    // NaN / Infinity / negatives -> 0
    const total =
        Number.isFinite(seconds) && seconds > 0 ? Math.floor(seconds) : 0;

    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;

    return (h > 0 ? [h, m, s] : [m, s])
        .map((n) => String(n).padStart(2, "0"))
        .join(":");
}

/**
 * Formats a duration in seconds as words for screen readers, in the given locale.
 *
 * Units that are zero are left out. Non-finite and negative values are treated as zero.
 *
 * @param seconds - Duration or elapsed time in seconds.
 * @param locale - BCP 47 locale of the words, such as `"en-US"`.
 *
 * @example
 * ```ts
 * formatSpokenTime(65, "en"); // "1 minute, 5 seconds"
 * formatSpokenTime(3725, "en"); // "1 hour, 2 minutes, 5 seconds"
 * formatSpokenTime(0, "en"); // "0 seconds"
 * ```
 */
export function formatSpokenTime(seconds: number, locale: string): string {
    const total =
        Number.isFinite(seconds) && seconds > 0 ? Math.floor(seconds) : 0;

    const units = [
        { unit: "hour", value: Math.floor(total / 3600) },
        { unit: "minute", value: Math.floor((total % 3600) / 60) },
        { unit: "second", value: total % 60 },
    ].filter(({ unit, value }) => value > 0 || (unit === "second" && !total));

    return new Intl.ListFormat(locale, { type: "unit", style: "long" }).format(
        units.map(({ unit, value }) =>
            new Intl.NumberFormat(locale, {
                style: "unit",
                unit,
                unitDisplay: "long",
            }).format(value)
        )
    );
}
