import type { ButtonSize, IconButtonWidth } from "@/components/Button";
import type { MediaPlaybackActions, MediaPlaybackState } from "../core";

interface PlayPause
    extends Pick<MediaPlaybackState, "ended" | "paused" | "status">,
        Pick<
            MediaPlaybackActions,
            "load" | "togglePlayPause" | "pause" | "play"
        > {}

export interface PlayPauseButtonProps {
    size?: ButtonSize;
    playback: PlayPause;
    width?: IconButtonWidth;
    label?: string;
}
