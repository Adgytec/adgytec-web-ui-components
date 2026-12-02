import clsx from "clsx";
import { Volume2, VolumeOff } from "lucide-react";
import { ToggleIconButton } from "@/components/Button";
import { Slider } from "@/components/Input";
import { useCanSetVolume } from "../core/useCanSetVolume";
import type { VolumeProps } from "./types";
import styles from "./volume.module.css";

/**
 * Media volume controller combining an instant mute/unmute toggle button and a granular volume slider.
 *
 * Automatically detects whether programmatic volume adjustments are supported on the client
 * via {@link useCanSetVolume} (e.g. mobile iOS browsers often restrict programmatic volume adjustment),
 * cleanly rendering only the mute toggle when volume cannot be adjusted.
 *
 * @example
 * ```tsx
 * <Volume
 *     buttonLabel="Toggle mute"
 *     sliderLabel="Volume level"
 *     playback={playback}
 * />
 * ```
 */
export const Volume: React.FC<VolumeProps> = ({
    sliderLabel,
    buttonLabel,
    playback,
}) => {
    const volumeSettable = useCanSetVolume();

    return (
        <div className={clsx(styles["volume"])}>
            <ToggleIconButton
                color="standard"
                icon={VolumeOff}
                selectedIcon={Volume2}
                isSelected={!playback.muted}
                onPress={() => playback.toggleMuteUnmute()}
                size="extra-small"
                width="wide"
                tooltip={buttonLabel}
                aria-label={buttonLabel ?? "Mute / Unmute"}
            />

            {volumeSettable && (
                <Slider
                    aria-label={sliderLabel ?? "Volume"}
                    isDisabled={playback.muted}
                    className={clsx(styles["volume-slider"])}
                    size="extra-small"
                    minValue={0}
                    maxValue={1}
                    step={0.01}
                    showInBetweenSteps={false}
                    formatOptions={{ style: "percent" }}
                    value={playback.volume}
                    onChange={playback.setVolume}
                />
            )}
        </div>
    );
};
