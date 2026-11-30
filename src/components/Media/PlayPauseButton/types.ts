import type { ButtonSize, IconButtonWidth } from "@/components/Button";
import type { MediaPlaybackActions, MediaPlaybackState } from "../core";

/**
 * Minimal media playback state and actions required by {@link PlayPauseButton}.
 */
export interface PlayPause
    extends Pick<MediaPlaybackState, "ended" | "paused" | "status">,
        Pick<
            MediaPlaybackActions,
            "load" | "togglePlayPause" | "pause" | "play"
        > {}

/**
 * Props for the [`PlayPauseButton`](src/components/Media/PlayPauseButton/PlayPauseButton.tsx) component.
 */
export interface PlayPauseButtonProps {
    /**
     * Size variant of the icon button.
     */
    size?: ButtonSize;
    /**
     * Playback controller state and actions.
     */
    playback: PlayPause;
    /**
     * Width shape variant of the icon button (`"narrow"`, `"standard"`, `"wide"`).
     */
    width?: IconButtonWidth;
    /**
     * Accessible label and tooltip for the button.
     */
    label?: string;
}
