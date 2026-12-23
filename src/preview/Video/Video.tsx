import { VideoPlayer } from "@/components/Media";
import { HlsQualityVideo } from "./HlsQualityVideo";

const SOURCES = {
    "1080": "https://cdn.jsdelivr.net/gh/chthomos/video-media-samples@master/big-buck-bunny-1080p-60fps-30sec.mp4",
    "480": "https://cdn.jsdelivr.net/gh/chthomos/video-media-samples@master/big-buck-bunny-480p-30sec.mp4",
};

export const VideoPreview = () => {
    return (
        <div className="items">
            <VideoPlayer
                className="video"
                label="Elephant Dream"
                description="The first Blender Open Movie from 2006"
            >
                {(ref) => <video src={SOURCES["1080"]} ref={ref} />}
            </VideoPlayer>

            <VideoPlayer className="video">
                {(ref) => <video src={SOURCES["480"]} ref={ref} />}
            </VideoPlayer>

            <HlsQualityVideo />

            <VideoPlayer
                className="video"
                label="Missing file"
                description="Fails to load, to show the error state and snackbar"
            >
                {(ref) => <video src="/missing.mp4" ref={ref} />}
            </VideoPlayer>
        </div>
    );
};
