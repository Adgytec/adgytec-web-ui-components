import { Pause, Play, RefreshCcw } from "lucide-react";
import { ToggleIconButton } from "@/components/Button";
import type { PlayPauseButtonProps } from "./types";

/**
 * Media playback toggle button supporting play, pause, replay, and error retry states.
 *
 * Automatically displays:
 * - A replay icon (`RefreshCcw`) when playback has reached the end (`playback.ended`).
 * - A pause icon (`Pause`) when actively playing (`!playback.paused`).
 * - A play icon (`Play`) when paused.
 *
 * If pressed while in an error state (`playback.status === "error"`), it attempts to recover
 * by invoking `playback.load()` instead of `togglePlayPause()`.
 *
 * @example
 * ```tsx
 * <PlayPauseButton
 *     label="Play / Pause"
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
    return (
        <ToggleIconButton
            size={size}
            color="standard"
            icon={playback.ended ? RefreshCcw : Play}
            selectedIcon={Pause}
            isSelected={!playback.paused}
            onPress={async () => {
                if (playback.status === "error") {
                    playback.load();
                    return;
                }

                await playback.togglePlayPause();
            }}
            width={width}
            tooltip={label}
            aria-label={label ?? (playback.ended ? "Replay" : "Play / Pause")}
        />
    );
};
