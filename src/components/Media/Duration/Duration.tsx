import { clsx } from "clsx";
import { typography } from "@/utils";
import { formatTime } from "../core";
import styles from "./duration.module.css";
import type { DurationProps } from "./types";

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
