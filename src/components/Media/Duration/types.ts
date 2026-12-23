import type { MediaPlaybackState } from "../core";

/**
 * Minimal media playback state required by {@link Duration}.
 */
export interface DurationPlayback
    extends Pick<MediaPlaybackState, "currentTime" | "duration"> {}

/**
 * Props for the [`Duration`](src/components/Media/Duration/Duration.tsx) component.
 */
export interface DurationProps {
    /**
     * Active scrub timestamp in seconds.
     * When defined, overrides `playback.currentTime` for immediate feedback while seeking.
     */
    scrubTime?: number | null;
    /**
     * Playback state object providing `currentTime` and total `duration`.
     */
    playback: DurationPlayback;
    /** Says what the elapsed time is, for screen readers. */
    elapsedLabel?: string;
    /** Says what the total time is, for screen readers. */
    durationLabel?: string;
}
