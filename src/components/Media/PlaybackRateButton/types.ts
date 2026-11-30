import type { MediaPlaybackActions, MediaPlaybackState } from "../core";

interface PlaybackRate
    extends Pick<MediaPlaybackState, "playbackRate">,
        Pick<MediaPlaybackActions, "setPlaybackRate"> {}

export interface PlaybackRateButtonProps {
    playbackRates: number[];
    playback: PlaybackRate;
    label?: string;
}
