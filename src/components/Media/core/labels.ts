/**
 * Accessible labels and tooltips for interactive controls in media players
 * such as {@link AudioPlayer} and {@link VideoPlayer}.
 */
export interface MediaControlLabels {
    /** Accessible label for the play/pause button when media is paused or playing. */
    playPause?: string;
    /** Accessible label for the play button when playback has ended (replay state). Falls back to `playPause`. */
    replay?: string;
    /** Accessible label for the mute/unmute toggle button. */
    muteUnmute?: string;
    /** Accessible label for the playback speed trigger button and popover options. */
    playbackRate?: string;
    /** Accessible label and tooltip for the settings button, which opens the menu of the playback speed and the quality. */
    settings?: string;
    /** Label of the quality submenu of the settings menu. */
    quality?: string;
    /** Accessible label for the scrub/seek slider. */
    seek?: string;
    /** Accessible label for the volume level slider. */
    volume?: string;
    /** Accessible label for the indeterminate loading/buffering indicator. */
    loading?: string;
    /** Accessible label for the error state icon. */
    error?: string;
    /** Accessible label and tooltip for the fullscreen button. */
    fullScreen?: string;
}

/**
 * Fallback empty control labels object.
 */
export const NO_LABELS: MediaControlLabels = {};
