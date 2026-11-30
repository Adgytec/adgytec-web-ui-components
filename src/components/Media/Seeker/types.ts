import type { MediaPlaybackActions, MediaPlaybackState } from "../core";

interface SeekerPlayback
    extends Pick<
            MediaPlaybackState,
            "duration" | "currentTime" | "buffered" | "paused" | "status"
        >,
        Pick<MediaPlaybackActions, "seekTo"> {}

export interface SeekerProps {
    label?: string;
    playback: SeekerPlayback;
}
