import type { PlaybackRate } from "../PlaybackRateButton";

/** One choice of a {@link VideoQuality}. */
export interface VideoQualityOption {
    /** Identifies the option. */
    id: string;
    /** The text shown for the option, such as `1080p` or `Auto (720p)`. */
    label: string;
}

/**
 * The quality choices of a video that comes in several renditions, such as an
 * HLS stream. The player only shows and reports the choice, so what a choice
 * does, such as switching a rendition, is up to the consumer.
 */
export interface VideoQuality {
    /** The choices, in the order shown. An automatic choice is one of them. */
    options: VideoQualityOption[];
    /** The `id` of the chosen option. */
    value: string;
    /** Called with the `id` of the option picked. */
    onChange: (id: string) => void;
}

/**
 * Props for the [`MediaSettingsButton`](src/components/Media/MediaSettingsButton/MediaSettingsButton.tsx) component.
 */
export interface MediaSettingsButtonProps {
    /** Available playback rate multiplier options. */
    playbackRates: number[];
    /** Playback controller state and action providing `playbackRate` and `setPlaybackRate`. */
    playback: PlaybackRate;
    /** The quality choices, which have their own submenu. */
    quality: VideoQuality;
    /** Accessible label and tooltip for the trigger button. */
    label?: string;
    /** Label of the playback speed submenu. */
    playbackRateLabel?: string;
    /** Label of the quality submenu. */
    qualityLabel?: string;
}
