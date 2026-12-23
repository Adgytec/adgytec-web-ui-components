import { Gauge, Settings, SlidersHorizontal } from "lucide-react";
import { SubmenuTrigger } from "react-aria-components";
import { Button } from "@/components/Button";
import {
    Menu,
    MenuItem,
    MenuPopover,
    MenuTrailingText,
    MenuTrigger,
    SubmenuPopover,
} from "@/components/Menu";
import type { MediaSettingsButtonProps } from "./types";

/**
 * Media settings trigger button and menu, with a submenu for the playback
 * speed and one for the quality of the video.
 *
 * Each submenu item shows the current choice at its end, and the choices are
 * single-select lists with the current one checked. A {@link VideoPlayer} shows
 * this in place of the {@link PlaybackRateButton} when it has a `quality`.
 *
 * @example
 * ```tsx
 * <MediaSettingsButton
 *     label="Settings"
 *     playbackRates={[0.5, 1, 1.5]}
 *     playback={playback}
 *     quality={{
 *         options: [
 *             { id: "auto", label: "Auto" },
 *             { id: "1", label: "720p" },
 *         ],
 *         value: "auto",
 *         onChange: (id) => setQuality(id),
 *     }}
 * />
 * ```
 */
export const MediaSettingsButton: React.FC<MediaSettingsButtonProps> = ({
    label,
    playbackRates,
    playback,
    quality,
    playbackRateLabel = "Playback speed",
    qualityLabel = "Quality",
}) => {
    const chosenQuality = quality.options.find(
        ({ id }) => id === quality.value
    );

    return (
        <MenuTrigger>
            <Button
                size="extra-small"
                icon={Settings}
                color="text"
                tooltip={label}
                aria-label={label}
            />

            <MenuPopover placement="top end">
                <Menu aria-label={label ?? "Settings"}>
                    <SubmenuTrigger>
                        <MenuItem
                            id="playback-rate"
                            label={playbackRateLabel}
                            leadingIcon={Gauge}
                            trailingText={
                                <MenuTrailingText>
                                    {playback.playbackRate}x
                                </MenuTrailingText>
                            }
                        />
                        <SubmenuPopover>
                            <Menu
                                aria-label={playbackRateLabel}
                                selectionMode="single"
                                disallowEmptySelection
                                selectedKeys={[playback.playbackRate]}
                                onSelectionChange={(keys) => {
                                    const [rate] = keys;
                                    if (rate === undefined) return;
                                    playback.setPlaybackRate(Number(rate));
                                }}
                            >
                                {playbackRates.map((speed) => (
                                    <MenuItem
                                        key={speed}
                                        id={speed}
                                        label={`${speed}x`}
                                    />
                                ))}
                            </Menu>
                        </SubmenuPopover>
                    </SubmenuTrigger>

                    <SubmenuTrigger>
                        <MenuItem
                            id="quality"
                            label={qualityLabel}
                            leadingIcon={SlidersHorizontal}
                            trailingText={
                                chosenQuality && (
                                    <MenuTrailingText>
                                        {chosenQuality.label}
                                    </MenuTrailingText>
                                )
                            }
                        />
                        <SubmenuPopover>
                            <Menu
                                aria-label={qualityLabel}
                                selectionMode="single"
                                disallowEmptySelection
                                selectedKeys={[quality.value]}
                                onSelectionChange={(keys) => {
                                    const [id] = keys;
                                    if (id === undefined) return;
                                    quality.onChange(String(id));
                                }}
                            >
                                {quality.options.map((option) => (
                                    <MenuItem
                                        key={option.id}
                                        id={option.id}
                                        label={option.label}
                                    />
                                ))}
                            </Menu>
                        </SubmenuPopover>
                    </SubmenuTrigger>
                </Menu>
            </MenuPopover>
        </MenuTrigger>
    );
};
