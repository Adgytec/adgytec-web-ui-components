import type { MediaPlaybackActions, MediaPlaybackState } from "../core";

/**
 * Minimal media playback state and actions required by {@link Seeker}.
 */
export interface SeekerPlayback
    extends Pick<
            MediaPlaybackState,
            "duration" | "currentTime" | "buffered" | "paused" | "status"
        >,
        Pick<MediaPlaybackActions, "seekTo">,
        // without it, the slider moves with `currentTime` only
        Partial<Pick<MediaPlaybackActions, "getCurrentTime">> {}

/**
 * Props for the [`Seeker`](src/components/Media/Seeker/Seeker.tsx) component.
 */
export interface SeekerProps {
    /**
     * Accessible label (`aria-label`) for the slider scrubber.
     */
    label?: string;
    /**
     * Playback controller state and action providing timeline values and seek functionality.
     */
    playback: SeekerPlayback;
    /** Says what the elapsed time is, for screen readers. */
    elapsedLabel?: string;
    /** Says what the total time is, for screen readers. */
    durationLabel?: string;
}
