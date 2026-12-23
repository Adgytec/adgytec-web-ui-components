import { Pause, Play, RefreshCcw } from "lucide-react";
import { ToggleIconButton } from "@/components/Button";
import { DEFAULT_MEDIA_LABELS, getPlayPauseAction } from "../core";
import { withoutPressed } from "../core/withoutPressed";
import type { PlayPauseButtonProps } from "./types";

/**
 * Media playback toggle button supporting play, pause, replay, and error retry states.
 *
 * Automatically displays:
 * - A reload icon (`RefreshCcw`) when playback has reached the end (`playback.ended`) or failed.
 * - A pause icon (`Pause`) when actively playing (`!playback.paused`).
 * - A play icon (`Play`) when paused.
 *
 * If pressed while in an error state (`playback.status === "error"`), it attempts to recover
 * by invoking `playback.load()` instead of `togglePlayPause()`.
 *
 * Its name is what pressing it does. Pass a `label` that follows the state, such as
 * `labels[getPlayPauseAction(playback)]`.
 *
 * @example
 * ```tsx
 * <PlayPauseButton
 *     label={playback.paused ? "Play" : "Pause"}
 *     playback={playback}
 *     size="medium"
 * />
 * ```
 */
export const PlayPauseButton: React.FC<PlayPauseButtonProps> = ({
    label,
    playback,
    size,
    width,
}) => {
    const action = getPlayPauseAction(playback);

    return (
        <ToggleIconButton
            size={size}
            color="standard"
            icon={action === "play" ? Play : RefreshCcw}
            selectedIcon={Pause}
            isSelected={action === "pause"}
            onPress={() => {
                if (action === "retry") playback.load();
                else void playback.togglePlayPause();
            }}
            width={width}
            tooltip={label}
            aria-label={label ?? DEFAULT_MEDIA_LABELS[action]}
            render={withoutPressed}
        />
    );
};
