import clsx from "clsx";
import { useState } from "react";
import { ProgressSlider } from "@/components/ProgressSlider";
import { Duration } from "../Duration";
import styles from "./seeker.module.css";
import type { SeekerProps } from "./types";

export const Seeker: React.FC<SeekerProps> = ({ label, playback }) => {
    const [scrubTime, setScrubTime] = useState<number | null>(null);

    return (
        <div className={clsx(styles["seeker"])}>
            <ProgressSlider
                className={clsx(styles["slider"])}
                aria-label={label}
                minValue={0}
                maxValue={playback.duration || 1}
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
