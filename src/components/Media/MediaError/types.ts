import type { MediaPlaybackActions, MediaPlaybackState } from "../core";

/**
 * Minimal media playback state and actions required by {@link MediaError}.
 */
export interface MediaErrorPlayback
    extends Pick<MediaPlaybackState, "status">,
        Pick<MediaPlaybackActions, "load"> {}

/**
 * Props for the [`MediaError`](src/components/Media/MediaError/MediaError.tsx) component.
 */
export interface MediaErrorProps {
    /** Playback controller state and action providing `status` and `load`. */
    playback: MediaErrorPlayback;
    /** Name of the media, put before the message to tell several players apart. */
    mediaLabel?: string;
    /** Message saying that the media can't be played. */
    label?: string;
    /** Label of the snackbar's action, which loads the media again. */
    retryLabel?: string;
}
