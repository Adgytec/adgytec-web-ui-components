/**
 * Accessible labels and tooltips for interactive controls in the {@link AudioPlayer}.
 */
export interface MediaControlLables {
    /** Accessible label for the play/pause button when audio is paused or playing. */
    playPause?: string;
    /** Accessible label for the play button when playback has ended (replay state). Falls back to `playPause`. */
    replay?: string;
    /** Accessible label for the mute/unmute toggle button. */
    muteUnmute?: string;
    /** Accessible label for the playback speed trigger button and popover options. */
    playbackRate?: string;
    /** Accessible label for the scrub/seek slider. */
    seek?: string;
    /** Accessible label for the volume level slider. */
    volume?: string;
    /** Accessible label for the indeterminate loading/buffering indicator. */
    loading?: string;
    /** Accessible label for the error state icon. */
    error?: string;
    fullScreen?: string;
}

/**
 * Fallback empty control labels object.
 */
export const NO_LABELS: MediaControlLables = {};
