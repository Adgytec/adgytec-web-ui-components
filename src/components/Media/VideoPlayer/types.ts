import type { ReactNode } from "react";
import type { MediaControlLables } from "../core";

export type VideoPlayerChildren = (
    ref: React.RefObject<HTMLVideoElement | null>
) => ReactNode;

export interface VideoPlayerProps {
    label?: string;
    description?: string;
    controlLabels?: MediaControlLables;
    children: VideoPlayerChildren;
    playbackRates?: number[];
}
