import { clsx } from "clsx";
import { useLocale, VisuallyHidden } from "react-aria";
import { typography } from "@/utils";
import { DEFAULT_MEDIA_LABELS, formatSpokenTime, formatTime } from "../core";
import styles from "./duration.module.css";
import type { DurationProps } from "./types";

/** A time shown as digits, and read as words with a label saying what it is. */
const Time = ({ label, seconds }: { label: string; seconds: number }) => {
    const { locale } = useLocale();

    return (
        <p className={clsx(styles["time"])}>
            <span aria-hidden="true">{formatTime(seconds)}</span>
            <VisuallyHidden elementType="span">
                {label}: {formatSpokenTime(seconds, locale)}
            </VisuallyHidden>
        </p>
    );
};

/**
 * Media timestamp readout displaying elapsed/scrub time and total media duration.
 *
 * Formats timestamps into `mm:ss` or `hh:mm:ss` strings via {@link formatTime}, and into
 * words for screen readers via {@link formatSpokenTime}.
 * When `scrubTime` is supplied, it displays the temporary scrub position instead of current playback time.
 *
 * @example
 * ```tsx
 * <Duration
 *     scrubTime={null}
 *     playback={playback}
 * />
 * ```
 */
export const Duration: React.FC<DurationProps> = ({
    scrubTime,
    playback,
    elapsedLabel = DEFAULT_MEDIA_LABELS.elapsed,
    durationLabel = DEFAULT_MEDIA_LABELS.duration,
}) => {
    return (
        <div className={clsx(styles["duration"], typography.labelMedium)}>
            <Time
                label={elapsedLabel}
                seconds={scrubTime ?? playback.currentTime}
            />

            {Number.isFinite(playback.duration) && (
                <Time label={durationLabel} seconds={playback.duration} />
            )}
        </div>
    );
};
