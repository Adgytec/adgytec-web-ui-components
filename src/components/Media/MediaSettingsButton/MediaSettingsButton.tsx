import { Settings } from "lucide-react";
import { SubmenuTrigger } from "react-aria-components";
import { IconButton } from "@/components/Button";
import {
    Menu,
    MenuItem,
    MenuPopover,
    MenuTrailingText,
    MenuTrigger,
    SubmenuPopover,
} from "@/components/Menu";
import { DEFAULT_MEDIA_LABELS } from "../core";
import type { MediaSettingsButtonProps } from "./types";

/**
 * Media settings trigger button and menu, with a submenu for each setting.
 *
 * Each item shows the current choice of its setting at its end, and the choices are a
 * single-select list with the current one checked. A {@link VideoPlayer} shows this in
 * place of the {@link PlaybackRateButton} when it has a `quality`.
 *
 * @example
 * ```tsx
 * <MediaSettingsButton
 *     label="Settings"
 *     settings={[
 *         {
 *             id: "quality",
 *             label: "Quality",
 *             options: [
 *                 { id: "auto", label: "Auto" },
 *                 { id: "1", label: "720p" },
 *             ],
 *             value: quality,
 *             onChange: setQuality,
 *         },
 *     ]}
 * />
 * ```
 */
export const MediaSettingsButton: React.FC<MediaSettingsButtonProps> = ({
    label,
    settings,
}) => {
    const name = label ?? DEFAULT_MEDIA_LABELS.settings;

    return (
        <MenuTrigger>
            <IconButton
                size="extra-small"
                icon={Settings}
                tooltip={label}
                aria-label={name}
            />

            <MenuPopover placement="top end">
                <Menu aria-label={name}>
                    {settings.map((setting) => {
                        const chosen = setting.options.find(
                            ({ id }) => id === setting.value
                        );

                        return (
                            <SubmenuTrigger key={setting.id}>
                                <MenuItem
                                    id={setting.id}
                                    label={setting.label}
                                    leadingIcon={setting.icon}
                                    trailingText={
                                        chosen && (
                                            <MenuTrailingText>
                                                {chosen.label}
                                            </MenuTrailingText>
                                        )
                                    }
                                />
                                <SubmenuPopover>
                                    <Menu
                                        aria-label={setting.label}
                                        selectionMode="single"
                                        disallowEmptySelection
                                        selectedKeys={[setting.value]}
                                        onSelectionChange={(keys) => {
                                            const [id] = keys;
                                            if (id === undefined) return;
                                            setting.onChange(String(id));
                                        }}
                                    >
                                        {setting.options.map((option) => (
                                            <MenuItem
                                                key={option.id}
                                                id={option.id}
                                                label={option.label}
                                            />
                                        ))}
                                    </Menu>
                                </SubmenuPopover>
                            </SubmenuTrigger>
                        );
                    })}
                </Menu>
            </MenuPopover>
        </MenuTrigger>
    );
};
