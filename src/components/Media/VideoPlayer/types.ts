import type { ReactNode } from "react";
import type { MediaControlLabels } from "../core";
import type { VideoQuality } from "../MediaSettingsButton";

/**
 * Render prop function providing a React ref to attach to the consumer's `<video>` media element.
 *
 * @param ref - Ref to be passed to the `<video>` JSX element.
 * @returns The video element or fragment containing the video element.
 */
export type VideoPlayerChildren = (
    ref: React.RefObject<HTMLVideoElement | null>
) => ReactNode;

/**
 * Props for the {@link VideoPlayer} component.
 */
export interface VideoPlayerProps
    extends Omit<React.ComponentPropsWithRef<"div">, "children"> {
    /** Optional title or video name displayed in the player header. */
    label?: string;
    /** Optional secondary subtitle or description displayed below the label. */
    description?: string;
    /** Optional localized accessible labels for controls and screen reader cues. */
    controlLabels?: MediaControlLabels;
    /** Render prop function providing the ref to attach to the underlying `<video>` element. */
    children: VideoPlayerChildren;
    /**
     * Available playback speed multiplier options displayed in the rate selector popover.
     * @default [0.5, 0.75, 1, 1.25, 1.5]
     */
    playbackRates?: number[];
    /**
     * The quality choices of a video that comes in several renditions, such as an HLS stream.
     * With two or more options, the playback speed button gives way to a settings button
     * whose menu has a submenu for the speed and one for the quality. Without them, the
     * speed button is shown as before.
     */
    quality?: VideoQuality;
}
