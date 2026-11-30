import { Pause, Play, RefreshCcw } from "lucide-react";
import { ToggleIconButton } from "@/components/Button";
import type { PlayPauseButtonProps } from "./types";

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
            aria-label={label}
        />
    );
};
