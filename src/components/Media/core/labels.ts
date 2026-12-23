import type { MediaPlaybackState } from "./media";

/**
 * Accessible labels and tooltips for interactive controls in media players
 * such as {@link AudioPlayer} and {@link VideoPlayer}.
 *
 * Every label has an English default for screen readers, see {@link DEFAULT_MEDIA_LABELS}.
 * A tooltip is only shown for a label that is given.
 */
export interface MediaControlLabels {
    /** Label for the play/pause button, for the states without a label of their own. */
    playPause?: string;
    /** Label for the play/pause button while paused. Falls back to `playPause`. */
    play?: string;
    /** Label for the play/pause button while playing. Falls back to `playPause`. */
    pause?: string;
    /** Label for the play/pause button when playback has ended. Falls back to `playPause`. */
    replay?: string;
    /** Label for the play/pause button after an error, and for the action of the error snackbar. */
    retry?: string;
    /** Label for the mute button, for the states without a label of their own. */
    muteUnmute?: string;
    /** Label for the mute button while there is sound. Falls back to `muteUnmute`. */
    mute?: string;
    /** Label for the mute button while there is none. Falls back to `muteUnmute`. */
    unmute?: string;
    /** Accessible label for the playback speed trigger button and popover options. */
    playbackRate?: string;
    /** Accessible label and tooltip for the settings button, which opens the menu of the playback speed and the quality. */
    settings?: string;
    /** Label of the quality submenu of the settings menu. */
    quality?: string;
    /** Accessible label for the scrub/seek slider. */
    seek?: string;
    /** Says what the first time under the seek slider is. */
    elapsed?: string;
    /** Says what the second time under the seek slider is. */
    duration?: string;
    /** Accessible label for the volume level slider. */
    volume?: string;
    /** Accessible label for the indeterminate loading/buffering indicator. */
    loading?: string;
    /** Message of the error snackbar, and accessible label for the error state icon. */
    error?: string;
    /** Accessible label and tooltip for the fullscreen button. */
    fullScreen?: string;
}

/**
 * Fallback empty control labels object.
 */
export const NO_LABELS: MediaControlLabels = {};

/** The English labels used for screen readers where no label is given. */
export const DEFAULT_MEDIA_LABELS = {
    player: { audio: "Audio player", video: "Video player" },
    play: "Play",
    pause: "Pause",
    replay: "Replay",
    retry: "Retry",
    mute: "Mute",
    unmute: "Unmute",
    playbackRate: "Playback speed",
    settings: "Settings",
    quality: "Quality",
    seek: "Seek",
    elapsed: "Elapsed",
    duration: "Duration",
    volume: "Volume",
    loading: "Loading",
    error: "This media can't be played",
    fullScreen: "Fullscreen",
} as const;

/** What pressing the play/pause button does in the current state. */
export function getPlayPauseAction(
    playback: Pick<MediaPlaybackState, "status" | "ended" | "paused">
): "retry" | "replay" | "play" | "pause" {
    if (playback.status === "error") return "retry";
    if (playback.ended) return "replay";
    return playback.paused ? "play" : "pause";
}

/** What pressing the mute button does in the current state. Volume 0 is as silent as muted. */
export function getMuteAction(
    playback: Pick<MediaPlaybackState, "muted" | "volume">
): "mute" | "unmute" {
    return playback.muted || playback.volume === 0 ? "unmute" : "mute";
}
