import type { MediaPlaybackActions, MediaPlaybackState } from "../core";

/**
 * Minimal media playback state and actions required by {@link PlaybackRateButton}.
 */
export interface PlaybackRate
    extends Pick<MediaPlaybackState, "playbackRate">,
        Pick<MediaPlaybackActions, "setPlaybackRate"> {}

/**
 * Props for the [`PlaybackRateButton`](src/components/Media/PlaybackRateButton/PlaybackRateButton.tsx) component.
 */
export interface PlaybackRateButtonProps {
    /**
     * Array of available playback rate multiplier options (e.g. `[0.5, 0.75, 1, 1.25, 1.5]`).
     */
    playbackRates: number[];
    /**
     * Playback controller state and action providing `playbackRate` and `setPlaybackRate`.
     */
    playback: PlaybackRate;
    /**
     * Accessible label and tooltip for the trigger button.
     */
    label?: string;
}
