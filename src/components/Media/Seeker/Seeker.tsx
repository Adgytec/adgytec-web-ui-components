import clsx from "clsx";
import { useState } from "react";
import { ProgressSlider } from "@/components/ProgressSlider";
import { Duration } from "../Duration";
import styles from "./seeker.module.css";
import type { SeekerProps } from "./types";

/**
 * Interactive media timeline scrubber with animated wave progression, buffered ranges, and duration timestamps.
 *
 * Integrates {@link ProgressSlider} and {@link Duration}:
 * - Renders an animated wavy track during playback (`!playback.paused`), flattening when paused.
 * - Displays loaded network data intervals behind active progress via `playback.buffered`.
 * - Disables interaction when media duration is unavailable or when in an error state (`playback.status === "error"`).
 * - Tracks local scrub time while dragging, committing the final timestamp via `playback.seekTo()` on release.
 *
 * @example
 * ```tsx
 * <Seeker
 *     label="Seek position"
 *     playback={playback}
 * />
 * ```
 */
export const Seeker: React.FC<SeekerProps> = ({ label, playback }) => {
    const [scrubTime, setScrubTime] = useState<number | null>(null);
    const step = Math.min(1, Math.max(0.01, playback.duration / 1000));

    return (
        <div className={clsx(styles["seeker"])}>
            <ProgressSlider
                className={clsx(styles["slider"])}
                aria-label={label}
                minValue={0}
                maxValue={playback.duration || 1}
                step={step}
                value={scrubTime ?? playback.currentTime}
                bufferedRanges={playback.buffered}
                wavy={!playback.paused}
                isDisabled={!playback.duration || playback.status === "error"}
                onChange={setScrubTime}
                onChangeEnd={(time) => {
                    playback.seekTo(time);
                    setScrubTime(null);
                }}
                formatOptions={{
                    style: "unit",
                    unit: "second",
                    unitDisplay: "long",
                    maximumFractionDigits: 0,
                }}
            />

            <Duration scrubTime={scrubTime} playback={playback} />
        </div>
    );
};
