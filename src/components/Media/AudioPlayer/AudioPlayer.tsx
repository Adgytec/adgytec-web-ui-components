import clsx from "clsx";
import { AudioLinesX } from "lucide-react";
import { useRef } from "react";
import { ButtonGroup } from "@/components/Button";
import { Icon } from "@/components/Icon";
import {
    CircularProgressIndicator,
    LinearProgressIndicator,
} from "@/components/ProgressIndicator";
import { ProgressSlider } from "@/components/ProgressSlider";
import { typography } from "@/utils";
import {
    formatTime,
    showProgressIndicator,
    useHTMLMediaPlayback,
} from "../core";
import { PlaybackRateButton } from "../PlaybackRateButton";
import { PlayPauseButton } from "../PlayPauseButton";
import { Seeker } from "../Seeker";
import { Volume } from "../Volume";
import styles from "./audioPlayer.module.css";
import {
    type AudioPlayerProps,
    DEFAULT_PLAYBACK_RATES,
    NO_LABELS,
} from "./types";

/**
 * An expressive, accessible audio player widget implementing Material Design 3 styling.
 *
 * Provides a comprehensive playback interface featuring:
 * - Play/Pause and Replay button states with responsive icons
 * - Title and description metadata layout
 * - Interactive seek bar powered by {@link ProgressSlider} with wave animation and buffered ranges
 * - Dynamic elapsed and total duration readouts formatted via {@link formatTime}
 * - Configurable playback speed popover selector
 * - Volume control slider and instant mute/unmute toggle
 * - Visual buffering and loading spinner (via {@link CircularProgressIndicator}) and error indicator icon
 *
 * Employs an inversion-of-control render-prop pattern via `children`, passing a React ref to be attached
 * to the consumer's `<audio>` HTML media element.
 *
 * @example
 * ```tsx
 * <AudioPlayer
 *     label="Episode 1"
 *     description="Introduction to Design Systems"
 * >
 *     {(ref) => <audio ref={ref} src="/track.mp3" preload="metadata" />}
 * </AudioPlayer>
 * ```
 */
export const AudioPlayer: React.FC<AudioPlayerProps> = ({
    label,
    description,
    playbackRates = DEFAULT_PLAYBACK_RATES,
    controlLabels: labels = NO_LABELS,
    children,
}) => {
    const ref = useRef<HTMLAudioElement | null>(null);
    const playback = useHTMLMediaPlayback(ref);

    const showHeader = label || description;

    const playPauseLabel = playback.ended
        ? (labels.replay ?? labels.playPause)
        : labels.playPause;

    return (
        <>
            {children(ref)}

            <div
                className={clsx(styles["player"])}
                data-header={showHeader || undefined}
            >
                {showHeader && (
                    <div className={clsx(styles["header"])}>
                        <ButtonGroup>
                            <PlayPauseButton
                                label={playPauseLabel}
                                size="medium"
                                width="narrow"
                                playback={playback}
                            />
                        </ButtonGroup>

                        <div className={clsx(styles["info"])}>
                            {label && (
                                <p
                                    className={clsx(
                                        styles["label"],
                                        typography.titleMediumEmphasized
                                    )}
                                >
                                    {label}
                                </p>
                            )}

                            {description && (
                                <p className={clsx(typography.bodyMedium)}>
                                    {description}
                                </p>
                            )}
                        </div>

                        {showProgressIndicator(playback.status) && (
                            <CircularProgressIndicator
                                wavy={false}
                                isIndeterminate
                                size={32}
                                aria-label={labels.loading}
                                className={clsx(styles["indicator"])}
                            />
                        )}

                        {playback.status === "error" && (
                            <Icon
                                className={clsx(styles["indicator"])}
                                icon={AudioLinesX}
                                data-error
                                {...(labels.error
                                    ? {
                                          role: "img",
                                          "aria-label": labels.error,
                                      }
                                    : {})}
                            />
                        )}
                    </div>
                )}

                <div className={clsx(styles["actions"])}>
                    {!showHeader && showProgressIndicator(playback.status) && (
                        <LinearProgressIndicator
                            isIndeterminate
                            wavy={false}
                            className={clsx(styles["progress-indicator"])}
                        />
                    )}

                    <Seeker label={labels.seek} playback={playback} />

                    <div className={clsx(styles["media-controls"])}>
                        {showHeader ? (
                            <PlaybackRateButton
                                label={labels.playbackRate}
                                playbackRates={playbackRates}
                                playback={playback}
                            />
                        ) : (
                            <ButtonGroup>
                                <PlayPauseButton
                                    label={playPauseLabel}
                                    size="extra-small"
                                    playback={playback}
                                    width="wide"
                                />

                                <PlaybackRateButton
                                    label={labels.playbackRate}
                                    playbackRates={playbackRates}
                                    playback={playback}
                                />
                            </ButtonGroup>
                        )}

                        <Volume
                            playback={playback}
                            buttonLabel={labels.muteUnmute}
                            sliderLabel={labels.volume}
                        />
                    </div>
                </div>
            </div>
        </>
    );
};
