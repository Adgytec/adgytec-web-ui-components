import clsx from "clsx";
import { Fullscreen } from "lucide-react";
import { useRef } from "react";
import { Button } from "react-aria-components";
import { ButtonGroup, IconButton } from "@/components/Button";
import {
    CircularProgressIndicator,
    LinearProgressIndicator,
} from "@/components/ProgressIndicator";
import { typography } from "@/utils";
import {
    DEFAULT_PLAYBACK_RATES,
    NO_LABELS,
    showProgressIndicator,
    useHTMLVideoPlayback,
} from "../core";
import { PlaybackRateButton } from "../PlaybackRateButton";
import { PlayPauseButton } from "../PlayPauseButton";
import { Seeker } from "../Seeker";
import { Volume } from "../Volume";
import type { VideoPlayerProps } from "./types";
import styles from "./videoPlayer.module.css";

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
    label,
    description,
    playbackRates = DEFAULT_PLAYBACK_RATES,
    controlLabels: labels = NO_LABELS,
    children,
    className,
    ...props
}) => {
    const ref = useRef<HTMLVideoElement | null>(null);
    const playback = useHTMLVideoPlayback(ref);

    const showHeader = label || description;

    const playPauseLabel = playback.ended
        ? (labels.replay ?? labels.playPause)
        : labels.playPause;

    return (
        <div
            {...props}
            className={clsx(styles["player"], className)}
            data-header={showHeader || undefined}
        >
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
                            aria-label={labels.loading}
                            className={clsx(styles["indicator"])}
                        />
                    )}
                </div>
            )}

            <div
                className={clsx(
                    !showHeader && styles["start"],
                    styles["video"]
                )}
            >
                <Button
                    className={clsx(styles["video-button"])}
                    onPress={async () => {
                        const video = ref.current;
                        if (!video || video.controls) return;

                        await playback.togglePlayPause();
                    }}
                    onKeyDown={(e) => {
                        switch (e.key) {
                            case "ArrowRight":
                                playback.seekTo(playback.currentTime + 5);
                                break;

                            case "ArrowLeft":
                                playback.seekTo(playback.currentTime - 5);
                                break;

                            case "ArrowUp":
                                playback.setVolume(playback.volume + 0.01);
                                break;

                            case "ArrowDown":
                                playback.setVolume(playback.volume - 0.01);
                                break;

                            case "m":
                                playback.toggleMuteUnmute();
                                break;

                            case "f":
                                playback.enterFullscreen();
                                break;
                        }
                    }}
                >
                    {children(ref)}
                </Button>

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
                            aria-label={labels.fullScreen}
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
                        className={clsx(styles["progress-indicator"])}
                    />
                )}

                <Seeker label={labels.seek} playback={playback} />

                <div className={clsx(styles["media-controls"])}>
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

                    <Volume
                        playback={playback}
                        buttonLabel={labels.muteUnmute}
                        sliderLabel={labels.volume}
                    />
                </div>
            </div>
        </div>
    );
};
