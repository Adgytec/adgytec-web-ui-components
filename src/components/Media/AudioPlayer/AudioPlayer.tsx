import clsx from "clsx";
import { AudioLinesX } from "lucide-react";
import { Focusable } from "react-aria";
import { ButtonGroup } from "@/components/Button";
import { Icon } from "@/components/Icon";
import {
    CircularProgressIndicator,
    LinearProgressIndicator,
} from "@/components/ProgressIndicator";
import { typography } from "@/utils";
import {
    DEFAULT_MEDIA_LABELS,
    DEFAULT_PLAYBACK_RATES,
    getMuteAction,
    getPlayPauseAction,
    NO_LABELS,
    showProgressIndicator,
    useElementRef,
    useHTMLMediaPlayback,
} from "../core";
import { handleMediaKeyDown, MEDIA_KEY_SHORTCUTS } from "../core/keyboard";
import { MediaError } from "../MediaError";
import { PlaybackRateButton } from "../PlaybackRateButton";
import { PlayPauseButton } from "../PlayPauseButton";
import { Seeker } from "../Seeker";
import { Volume } from "../Volume";
import styles from "./audioPlayer.module.css";
import type { AudioPlayerProps } from "./types";

/**
 * An expressive, accessible audio player widget implementing Material Design 3 styling.
 *
 * Internally composed of modular media subcomponents:
 * - {@link PlayPauseButton}: Play/Pause and Replay states with error recovery
 * - {@link Seeker}: Interactive seek bar with animated wave progress, buffered ranges, and {@link Duration} timestamps
 * - {@link PlaybackRateButton}: Configurable playback speed popover selector
 * - {@link Volume}: Granular volume slider and instant mute/unmute toggle
 *
 * Supports two layout modes:
 * - **Header Layout**: Rendered when `label` or `description` is provided, featuring a dedicated top header card
 *   with play/pause toggle, track metadata, and circular loading/error indicators.
 * - **Compact / Headerless Layout**: Rendered when neither `label` nor `description` is provided, condensing all
 *   controls into a streamlined actions card with an inline linear loading indicator along the bottom.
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
 *
 * @example
 * ```tsx
 * // Compact headerless player
 * <AudioPlayer>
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
    className,
    "aria-label": ariaLabel,
    ...props
}) => {
    const [ref, element] = useElementRef<HTMLAudioElement>();
    const playback = useHTMLMediaPlayback(ref, element);

    const showHeader = Boolean(label || description);

    const errorIcon = playback.status === "error" && (
        <Icon
            className={clsx(styles["indicator"])}
            icon={AudioLinesX}
            data-error
            role="img"
            aria-label={labels.error ?? DEFAULT_MEDIA_LABELS.error}
        />
    );

    const playPauseLabel =
        labels[getPlayPauseAction(playback)] ?? labels.playPause;
    const muteLabel = labels[getMuteAction(playback)] ?? labels.muteUnmute;

    return (
        <Focusable
            onKeyDown={(e) => {
                if (e.target !== e.currentTarget) {
                    e.continuePropagation();
                    return;
                }

                if (!handleMediaKeyDown(e, playback)) {
                    e.continuePropagation();
                }
            }}
        >
            <div
                role="application"
                aria-keyshortcuts={MEDIA_KEY_SHORTCUTS}
                {...props}
                aria-label={
                    ariaLabel ??
                    (props["aria-labelledby"]
                        ? undefined
                        : (label ?? DEFAULT_MEDIA_LABELS.player.audio))
                }
                className={clsx(styles["player"], className)}
                data-header={showHeader || undefined}
            >
                {children(ref)}

                <MediaError
                    playback={playback}
                    mediaLabel={label}
                    label={labels.error}
                    retryLabel={labels.retry}
                />

                {showHeader && (
                    <div className={clsx(styles["header"])}>
                        <ButtonGroup size="medium">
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
                                aria-label={
                                    labels.loading ??
                                    DEFAULT_MEDIA_LABELS.loading
                                }
                                className={clsx(styles["indicator"])}
                            />
                        )}

                        {errorIcon}
                    </div>
                )}

                <div className={clsx(styles["actions"])}>
                    {!showHeader && showProgressIndicator(playback.status) && (
                        <LinearProgressIndicator
                            isIndeterminate
                            wavy={false}
                            aria-label={
                                labels.loading ?? DEFAULT_MEDIA_LABELS.loading
                            }
                            className={clsx(styles["progress-indicator"])}
                        />
                    )}

                    <Seeker
                        label={labels.seek}
                        elapsedLabel={labels.elapsed}
                        durationLabel={labels.duration}
                        playback={playback}
                    />

                    <div className={clsx(styles["media-controls"])}>
                        {showHeader ? (
                            <PlaybackRateButton
                                label={labels.playbackRate}
                                playbackRates={playbackRates}
                                playback={playback}
                            />
                        ) : (
                            <ButtonGroup size="extra-small">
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

                        {!showHeader && errorIcon}

                        <Volume
                            playback={playback}
                            buttonLabel={muteLabel}
                            sliderLabel={labels.volume}
                        />
                    </div>
                </div>
            </div>
        </Focusable>
    );
};
