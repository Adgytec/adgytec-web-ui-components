import clsx from "clsx";
import { Fullscreen, Gauge, SlidersHorizontal, VideoOff } from "lucide-react";
import { useEffect, useRef } from "react";
import { Focusable, useObjectRef, usePress } from "react-aria";
import { ButtonGroup, IconButton } from "@/components/Button";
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
    useHTMLVideoPlayback,
} from "../core";
import { handleMediaKeyDown, MEDIA_KEY_SHORTCUTS } from "../core/keyboard";
import { MediaError } from "../MediaError";
import { MediaSettingsButton } from "../MediaSettingsButton";
import { PlaybackRateButton } from "../PlaybackRateButton";
import { PlayPauseButton } from "../PlayPauseButton";
import { Seeker } from "../Seeker";
import { Volume } from "../Volume";
import type { VideoPlayerProps } from "./types";
import styles from "./videoPlayer.module.css";

/**
 * An expressive, accessible video player widget implementing Material Design 3 styling.
 *
 * Internally composed of modular media subcomponents:
 * - {@link PlayPauseButton}: Play/Pause and Replay states with error recovery
 * - {@link Seeker}: Interactive seek bar with animated wave progress, buffered ranges, and {@link Duration} timestamps
 * - {@link PlaybackRateButton}: Configurable playback speed popover selector
 * - {@link Volume}: Granular volume slider and instant mute/unmute toggle
 *
 * Supports two layout modes:
 * - **Header Layout**: Rendered when `label` or `description` is provided, featuring a top header card
 *   with video metadata and a circular loading/buffering indicator.
 * - **Headerless Layout**: Rendered when neither `label` nor `description` is provided, integrating an
 *   inline linear loading indicator along the bottom of the controls card.
 *
 * Integrates {@link useHTMLVideoPlayback} for native fullscreen support (standard Fullscreen API and
 * Safari/iOS WebKit fullscreen). Pressing or clicking the video surface toggles play/pause (or retries
 * loading on error) when native fullscreen controls are inactive, and keyboard shortcuts on the focused
 * player container support toggling play/pause (`Space`/`Enter`), seeking (`ArrowLeft`/`ArrowRight` by 5s, or 1s for media under a minute),
 * volume adjustment (`ArrowUp`/`ArrowDown` by 5%), muting (`m`), and entering fullscreen (`f`).
 *
 * Employs an inversion-of-control render-prop pattern via `children`, passing a React ref to be attached
 * to the consumer's `<video>` HTML media element.
 *
 * @example
 * ```tsx
 * <VideoPlayer
 *     label="Elephant Dream"
 *     description="The first Blender Open Movie from 2006"
 * >
 *     {(ref) => <video ref={ref} src="/video.mp4" preload="metadata" />}
 * </VideoPlayer>
 * ```
 *
 * @example
 * ```tsx
 * // Headerless video player
 * <VideoPlayer>
 *     {(ref) => <video ref={ref} src="/video.mp4" preload="metadata" />}
 * </VideoPlayer>
 * ```
 */
export const VideoPlayer: React.FC<VideoPlayerProps> = ({
    label,
    description,
    playbackRates = DEFAULT_PLAYBACK_RATES,
    quality,
    controlLabels: labels = NO_LABELS,
    children,
    className,
    "aria-label": ariaLabel,
    ref: forwardedRef,
    ...props
}) => {
    const [ref, element] = useElementRef<HTMLVideoElement>();
    const playerRef = useObjectRef(forwardedRef);
    const wasFullscreenRef = useRef(false);
    const playback = useHTMLVideoPlayback(ref, element);

    useEffect(() => {
        if (wasFullscreenRef.current && !playback.isFullscreen) {
            playerRef.current?.focus({ preventScroll: true });
        }

        wasFullscreenRef.current = playback.isFullscreen;
    }, [playback.isFullscreen, playerRef]);

    const { pressProps } = usePress({
        onPress: async () => {
            const video = ref.current;
            if (!video || video.controls) return;

            if (playback.status === "error") {
                playback.load();
                return;
            }

            await playback.togglePlayPause();
        },
    });

    const showHeader = Boolean(label || description);

    const errorIcon = playback.status === "error" && (
        <Icon
            className={clsx(styles["indicator"])}
            icon={VideoOff}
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

                const enterFullscreen = playback.canFullscreen
                    ? playback.enterFullscreen
                    : undefined;
                if (!handleMediaKeyDown(e, playback, enterFullscreen)) {
                    e.continuePropagation();
                }
            }}
        >
            <div
                ref={playerRef}
                role="application"
                aria-keyshortcuts={
                    playback.canFullscreen
                        ? `${MEDIA_KEY_SHORTCUTS} F`
                        : MEDIA_KEY_SHORTCUTS
                }
                {...props}
                aria-label={
                    ariaLabel ??
                    (props["aria-labelledby"]
                        ? undefined
                        : (label ?? DEFAULT_MEDIA_LABELS.player.video))
                }
                className={clsx(styles["player"], className)}
                data-header={showHeader || undefined}
            >
                <MediaError
                    playback={playback}
                    mediaLabel={label}
                    label={labels.error}
                    retryLabel={labels.retry}
                />

                {showHeader && (
                    <div className={clsx(styles["header"])}>
                        <div>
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

                <div
                    className={clsx(
                        !showHeader && styles["start"],
                        styles["video"]
                    )}
                >
                    <div
                        {...pressProps}
                        className={clsx(styles["video-surface"])}
                    >
                        <div
                            className={clsx(styles["video-media"])}
                            inert={!playback.isFullscreen}
                        >
                            {children(ref)}
                        </div>
                    </div>

                    {playback.canFullscreen && (
                        <div
                            className={clsx(styles["full-screen"])}
                            data-playing={!playback.paused || undefined}
                        >
                            <IconButton
                                icon={Fullscreen}
                                size="extra-small"
                                color="tonal"
                                tooltip={labels.fullScreen}
                                aria-label={
                                    labels.fullScreen ??
                                    DEFAULT_MEDIA_LABELS.fullScreen
                                }
                                onPress={playback.enterFullscreen}
                            />
                        </div>
                    )}
                </div>

                <div className={clsx(styles["controls"])}>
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
                        <ButtonGroup size="extra-small">
                            <PlayPauseButton
                                label={playPauseLabel}
                                size="extra-small"
                                playback={playback}
                                width="wide"
                            />

                            {quality && quality.options.length > 1 ? (
                                <MediaSettingsButton
                                    label={labels.settings}
                                    settings={[
                                        {
                                            id: "playback-rate",
                                            label:
                                                labels.playbackRate ??
                                                DEFAULT_MEDIA_LABELS.playbackRate,
                                            icon: Gauge,
                                            options: playbackRates.map(
                                                (rate) => ({
                                                    id: String(rate),
                                                    label: `${rate}x`,
                                                })
                                            ),
                                            value: String(
                                                playback.playbackRate
                                            ),
                                            onChange: (rate) =>
                                                playback.setPlaybackRate(
                                                    Number(rate)
                                                ),
                                        },
                                        {
                                            ...quality,
                                            id: "quality",
                                            label:
                                                labels.quality ??
                                                DEFAULT_MEDIA_LABELS.quality,
                                            icon: SlidersHorizontal,
                                        },
                                    ]}
                                />
                            ) : (
                                <PlaybackRateButton
                                    label={labels.playbackRate}
                                    playbackRates={playbackRates}
                                    playback={playback}
                                />
                            )}
                        </ButtonGroup>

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
