import type { MediaPlaybackState } from "../core";

interface DurationPlayback
    extends Pick<MediaPlaybackState, "currentTime" | "duration"> {}

export interface DurationProps {
    scrubTime?: number | null;
    playback: DurationPlayback;
}
