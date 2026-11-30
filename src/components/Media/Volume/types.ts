import type { MediaPlaybackActions, MediaPlaybackState } from "../core";

interface VolumePlayback
    extends Pick<MediaPlaybackState, "muted" | "volume">,
        Pick<
            MediaPlaybackActions,
            "setVolume" | "toggleMuteUnmute" | "mute" | "unmute"
        > {}

export interface VolumeProps {
    buttonLabel?: string;
    sliderLabel?: string;
    playback: VolumePlayback;
}
