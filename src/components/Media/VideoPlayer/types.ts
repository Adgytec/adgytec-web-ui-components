import type { ReactNode } from "react";
import type { MediaControlLables } from "../core";

export type VideoPlayerChildren = (
    ref: React.RefObject<HTMLVideoElement | null>
) => ReactNode;

export interface VideoPlayerProps
    extends Omit<React.ComponentPropsWithRef<"div">, "children"> {
    label?: string;
    description?: string;
    controlLabels?: MediaControlLables;
    children: VideoPlayerChildren;
    playbackRates?: number[];
}
