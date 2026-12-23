import clsx from "clsx";
import { Gauge } from "lucide-react";
import { FocusScope } from "react-aria";
import { DialogTrigger } from "react-aria-components";
import {
    Button,
    ConnectedButton,
    ConnectedButtonGroup,
} from "@/components/Button";
import { Popover } from "@/components/Popover";
import { DEFAULT_MEDIA_LABELS } from "../core";
import styles from "./playbackRateButton.module.css";
import type { PlaybackRateButtonProps } from "./types";

/**
 * Media playback speed selector trigger button and popover menu.
 *
 * Displays the current speed multiplier as button text (e.g. `1x`, `1.5x`) alongside a gauge icon.
 * Clicking the button opens an accessible popover containing a connected button group of speed options.
 *
 * @example
 * ```tsx
 * <PlaybackRateButton
 *     label="Playback speed"
 *     playbackRates={[0.5, 0.75, 1, 1.25, 1.5]}
 *     playback={playback}
 * />
 * ```
 */
export const PlaybackRateButton: React.FC<PlaybackRateButtonProps> = ({
    label,
    playbackRates,
    playback,
}) => {
    const name = label ?? DEFAULT_MEDIA_LABELS.playbackRate;

    return (
        <DialogTrigger>
            <Button
                size="extra-small"
                icon={Gauge}
                color="text"
                tooltip={label}
                aria-label={`${name}, ${playback.playbackRate}x`}
            >
                {playback.playbackRate}x
            </Button>

            <Popover className={clsx(styles["playback"])}>
                <FocusScope autoFocus>
                    <ConnectedButtonGroup
                        aria-label={name}
                        disallowEmptySelection
                        selectedKeys={[playback.playbackRate]}
                        onSelectionChange={(keys) => {
                            const [rate] = keys;
                            if (!rate) return;
                            playback.setPlaybackRate(Number(rate));
                        }}
                        size="extra-small"
                    >
                        {playbackRates.map((speed) => (
                            <ConnectedButton key={speed} id={speed}>
                                {speed}x
                            </ConnectedButton>
                        ))}
                    </ConnectedButtonGroup>
                </FocusScope>
            </Popover>
        </DialogTrigger>
    );
};
