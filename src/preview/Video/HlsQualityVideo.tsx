import Hls from "hls.js";
import { type RefObject, useEffect, useRef, useState } from "react";
import { VideoPlayer } from "@/components/Media";

/** A stream of five renditions, as the quality choices need several. */
const STREAM = "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8";

const AUTO = "auto";

/** The video element of the player, fed by hls.js, which reports the renditions. */
const HlsSource = ({
    videoRef,
    onLevels,
    onPlaying,
    hlsRef,
}: {
    videoRef: RefObject<HTMLVideoElement | null>;
    onLevels: (heights: number[]) => void;
    onPlaying: (level: number) => void;
    hlsRef: RefObject<Hls | null>;
}) => {
    useEffect(() => {
        const video = videoRef.current;
        if (!video || !Hls.isSupported()) return;

        const hls = new Hls();
        hls.loadSource(STREAM);
        hls.attachMedia(video);
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
            onLevels(hls.levels.map(({ height }) => height));
        });
        hls.on(Hls.Events.LEVEL_SWITCHED, (_, { level }) => onPlaying(level));
        hlsRef.current = hls;

        return () => {
            hls.destroy();
            hlsRef.current = null;
        };
    }, [videoRef, onLevels, onPlaying, hlsRef]);

    return <video ref={videoRef} playsInline preload="metadata" />;
};

/** An HLS stream whose renditions are the quality choices of the player. */
export const HlsQualityVideo = () => {
    const [heights, setHeights] = useState<number[]>([]);
    const [playing, setPlaying] = useState(-1);
    const [chosen, setChosen] = useState(AUTO);
    const hlsRef = useRef<Hls | null>(null);

    const playingHeight = heights[playing];
    // The highest rendition first.
    const levels = heights
        .map((height, index) => ({ id: String(index), height }))
        .sort((a, b) => b.height - a.height);

    return (
        <VideoPlayer
            className="video"
            label="HLS stream"
            description="Quality choices from the renditions of the stream"
            controlLabels={{ settings: "Settings", quality: "Quality" }}
            quality={{
                options: [
                    {
                        id: AUTO,
                        label: playingHeight
                            ? `Auto (${playingHeight}p)`
                            : "Auto",
                    },
                    ...levels.map(({ id, height }) => ({
                        id,
                        label: `${height}p`,
                    })),
                ],
                value: chosen,
                onChange: (id) => {
                    setChosen(id);
                    if (hlsRef.current) {
                        hlsRef.current.currentLevel =
                            id === AUTO ? -1 : Number(id);
                    }
                },
            }}
        >
            {(ref) => (
                <HlsSource
                    videoRef={ref}
                    onLevels={setHeights}
                    onPlaying={setPlaying}
                    hlsRef={hlsRef}
                />
            )}
        </VideoPlayer>
    );
};
