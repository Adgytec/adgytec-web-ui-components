import { VideoPlayer } from "@/components/Media";

export const VideoPreview = () => {
    return (
        <div className="items videos">
            <VideoPlayer
                className="video"
                label="Elephant Dream"
                description="The first Blender Open Movie from 2006"
            >
                {(ref) => (
                    <video
                        src="https://cdn.jsdelivr.net/gh/chthomos/video-media-samples@master/big-buck-bunny-1080p-60fps-30sec.mp4"
                        ref={ref}
                    />
                )}
            </VideoPlayer>

            <VideoPlayer className="video">
                {(ref) => (
                    <video
                        src="https://cdn.jsdelivr.net/gh/chthomos/video-media-samples@master/big-buck-bunny-480p-30sec.mp4"
                        ref={ref}
                    />
                )}
            </VideoPlayer>
        </div>
    );
};
