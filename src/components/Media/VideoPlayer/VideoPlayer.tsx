import { useRef } from "react";
import type { VideoPlayerProps } from "./types";

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ children }) => {
    const ref = useRef<HTMLVideoElement | null>(null);
    return <div>{children(ref)}</div>;
};
