import type { MediaPlaybackActions, MediaPlaybackState } from "../core";

/**
 * Minimal media playback state and actions required by {@link Volume}.
 */
export interface VolumePlayback
    extends Pick<MediaPlaybackState, "muted" | "volume">,
        Pick<
            MediaPlaybackActions,
            "setVolume" | "toggleMuteUnmute" | "mute" | "unmute"
        > {}

/**
 * Props for the [`Volume`](src/components/Media/Volume/Volume.tsx) component.
 */
export interface VolumeProps {
    /**
     * Accessible label and tooltip for the mute/unmute toggle button.
     */
    buttonLabel?: string;
    /**
     * Accessible label (`aria-label`) for the volume slider.
     */
    sliderLabel?: string;
    /**
     * Playback controller state and actions providing volume control and mute toggling.
     */
    playback: VolumePlayback;
}
