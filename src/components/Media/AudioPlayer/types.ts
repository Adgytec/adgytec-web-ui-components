import type { ReactNode } from "react";
import type { MediaControlLables } from "../core/labels";

/**
 * Render prop function providing a React ref to attach to the consumer's `<audio>` media element.
 *
 * @param ref - Ref to be passed to the `<audio>` JSX element.
 * @returns The audio element or fragment containing the audio element.
 */
export type AudioPlayerChildren = (
    ref: React.RefObject<HTMLAudioElement | null>
) => ReactNode;

/**
 * Props for the {@link AudioPlayer} component.
 */
export interface AudioPlayerProps
    extends Omit<React.ComponentPropsWithRef<"div">, "children"> {
    /** Optional title or track name displayed in the player header. */
    label?: string;
    /** Optional secondary subtitle or description displayed below the label. */
    description?: string;
    /** Optional localized accessible labels for controls and screen reader cues. */
    controlLabels?: MediaControlLables;
    /** Render prop function providing the ref to attach to the underlying `<audio>` element. */
    children: AudioPlayerChildren;
    /**
     * Available playback speed multiplier options displayed in the rate selector popover.
     * @default [0.5, 0.75, 1, 1.25, 1.5]
     */
    playbackRates?: number[];
}
