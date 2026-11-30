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
import styles from "./playbackRateButton.module.css";
import type { PlaybackRateButtonProps } from "./types";

export const PlaybackRateButton: React.FC<PlaybackRateButtonProps> = ({
    label,
    playbackRates,
    playback,
}) => {
    return (
        <DialogTrigger>
            <Button
                size="extra-small"
                icon={Gauge}
                color="text"
                tooltip={label}
                aria-label={label}
            >
                {playback.playbackRate}x
            </Button>

            <Popover className={clsx(styles["playback"])}>
                <FocusScope autoFocus>
                    <ConnectedButtonGroup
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
