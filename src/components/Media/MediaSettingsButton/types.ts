import type { LucideIcon } from "lucide-react";

/** One choice of a {@link MediaSetting}. */
export interface MediaSettingOption {
    /** Identifies the option. */
    id: string;
    /** The text shown for the option, such as `1.5x` or `1080p`. */
    label: string;
}

/** The choices of a setting, and which one is chosen. */
export interface MediaSettingChoice {
    /** The choices, in the order shown. */
    options: MediaSettingOption[];
    /** The `id` of the chosen option. */
    value: string;
    /** Called with the `id` of the option picked. */
    onChange: (id: string) => void;
}

/** A setting of the menu of {@link MediaSettingsButton}, with its own submenu. */
export interface MediaSetting extends MediaSettingChoice {
    /** Identifies the setting. */
    id: string;
    /** The name of the setting, such as `Quality`. */
    label: string;
    /** Icon shown before the name. */
    icon?: LucideIcon;
}

/**
 * The quality choices of a video that comes in several renditions, such as an
 * HLS stream. An automatic choice is one of the options. The player only shows
 * and reports the choice, so what a choice does, such as switching a rendition,
 * is up to the consumer.
 */
export interface VideoQuality extends MediaSettingChoice {}

/**
 * Props for the [`MediaSettingsButton`](src/components/Media/MediaSettingsButton/MediaSettingsButton.tsx) component.
 */
export interface MediaSettingsButtonProps {
    /** The settings, in the order shown. */
    settings: MediaSetting[];
    /** Accessible label and tooltip for the trigger button. */
    label?: string;
}
