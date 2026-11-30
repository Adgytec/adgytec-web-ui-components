import { clsx } from "clsx";
import { typography } from "@/utils";
import { formatTime } from "../core";
import styles from "./duration.module.css";
import type { DurationProps } from "./types";

/**
 * Media timestamp readout displaying elapsed/scrub time and total media duration.
 *
 * Formats timestamps into `mm:ss` or `hh:mm:ss` strings via {@link formatTime}.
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
export const Duration: React.FC<DurationProps> = ({ scrubTime, playback }) => {
    return (
        <div className={clsx(styles["duration"], typography.labelMedium)}>
            <p>{formatTime(scrubTime ?? playback.currentTime)}</p>

            {Number.isFinite(playback.duration) && (
                <p>{formatTime(playback.duration)}</p>
            )}
        </div>
    );
};
