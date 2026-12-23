import clsx from "clsx";
import { Volume2, VolumeOff } from "lucide-react";
import { ToggleIconButton } from "@/components/Button";
import { Slider } from "@/components/Input";
import { DEFAULT_MEDIA_LABELS, getMuteAction } from "../core";
import { useCanSetVolume } from "../core/useCanSetVolume";
import { withoutPressed } from "../core/withoutPressed";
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
 *     buttonLabel={playback.muted ? "Unmute" : "Mute"}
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
    const muteAction = getMuteAction(playback);

    return (
        <div className={clsx(styles["volume"])}>
            <ToggleIconButton
                color="standard"
                icon={VolumeOff}
                selectedIcon={Volume2}
                isSelected={muteAction === "mute"}
                onPress={() => playback.toggleMuteUnmute()}
                size="extra-small"
                tooltip={buttonLabel}
                aria-label={buttonLabel ?? DEFAULT_MEDIA_LABELS[muteAction]}
                render={withoutPressed}
            />

            {volumeSettable && (
                <Slider
                    aria-label={sliderLabel ?? DEFAULT_MEDIA_LABELS.volume}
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
