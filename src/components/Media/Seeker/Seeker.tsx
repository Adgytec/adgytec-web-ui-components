import clsx from "clsx";
import { useEffect, useState } from "react";
import { I18nProvider, useLocale } from "react-aria";
import { ProgressSlider } from "@/components/ProgressSlider";
import { DEFAULT_MEDIA_LABELS, formatSpokenTime } from "../core";
import { getSeekStep, hasModifier } from "../core/keyboard";
import { Duration } from "../Duration";
import styles from "./seeker.module.css";
import type { SeekerProps } from "./types";
import { usePlayingTime } from "./usePlayingTime";

/** Which way the arrow keys move a slider that runs from left to right. */
const ARROW_DIRECTION: Record<string, number> = {
    ArrowRight: 1,
    ArrowUp: 1,
    ArrowLeft: -1,
    ArrowDown: -1,
};

/**
 * Interactive media timeline scrubber with animated wave progression, buffered ranges, and duration timestamps.
 *
 * Integrates {@link ProgressSlider} and {@link Duration}:
 * - Renders an animated wavy track during playback (`!playback.paused`), flattening when paused.
 * - Moves on every frame during playback, where the playback has `getCurrentTime()`.
 * - Displays loaded network data intervals behind active progress via `playback.buffered`.
 * - Disables interaction when media duration is unavailable or when in an error state (`playback.status === "error"`).
 * - Tracks local scrub time while dragging, committing the final timestamp via `playback.seekTo()` on release.
 * - Moves by 5 seconds per arrow key press, or by 1 second for media under a minute.
 * - Runs from left to right in right-to-left layouts too, as media timelines and the play icon do.
 *
 * @example
 * ```tsx
 * <Seeker
 *     label="Seek position"
 *     playback={playback}
 * />
 * ```
 */
export const Seeker: React.FC<SeekerProps> = ({
    label,
    elapsedLabel,
    durationLabel,
    playback,
}) => {
    const { locale } = useLocale();
    const [scrubTime, setScrubTime] = useState<number | null>(null);
    const hasDuration =
        Number.isFinite(playback.duration) && playback.duration > 0;
    const isDisabled = !hasDuration || playback.status === "error";
    const activeScrubTime = isDisabled ? null : scrubTime;
    const step = hasDuration
        ? Math.min(1, Math.max(0.01, playback.duration / 10000))
        : 1;
    const [playingTime, setPlayingTime] = usePlayingTime(playback, step);

    const time = activeScrubTime ?? playback.currentTime;

    useEffect(() => {
        if (isDisabled) setScrubTime(null);
    }, [isDisabled]);

    // The slider's own step is as fine as dragging needs, which is far too
    // small for a key press. Shift is left to the slider, which moves a page.
    const seekWithArrows = (e: React.KeyboardEvent) => {
        const direction = ARROW_DIRECTION[e.key];
        if (!direction || isDisabled || e.shiftKey || hasModifier(e)) return;

        e.preventDefault();
        e.stopPropagation();
        playback.seekTo(
            playback.currentTime + direction * getSeekStep(playback.duration)
        );
    };

    return (
        <div className={clsx(styles["seeker"])} dir="ltr">
            <div onKeyDownCapture={seekWithArrows}>
                {/* React Aria takes the direction from the locale */}
                <I18nProvider locale="en-US">
                    <ProgressSlider
                        className={clsx(styles["slider"])}
                        aria-label={label ?? DEFAULT_MEDIA_LABELS.seek}
                        minValue={0}
                        maxValue={hasDuration ? playback.duration : 1}
                        step={step}
                        value={
                            hasDuration
                                ? (activeScrubTime ?? playingTime ?? time)
                                : 0
                        }
                        bufferedRanges={playback.buffered}
                        wavy={!playback.paused}
                        isDisabled={isDisabled}
                        onChange={setScrubTime}
                        onChangeEnd={(end) => {
                            playback.seekTo(end);
                            // or it is back at the old position for a frame
                            setPlayingTime((prev) =>
                                prev === null ? prev : end
                            );
                            setScrubTime(null);
                        }}
                        // not the slider's value, which is rounded to its step
                        getValueText={() => formatSpokenTime(time, locale)}
                    />
                </I18nProvider>
            </div>

            <Duration
                scrubTime={activeScrubTime}
                playback={playback}
                elapsedLabel={elapsedLabel}
                durationLabel={durationLabel}
            />
        </div>
    );
};
