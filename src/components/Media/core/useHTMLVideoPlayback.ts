import {
    type RefObject,
    useCallback,
    useEffect,
    useMemo,
    useState,
} from "react";
// adjust these import paths to your repo
import type { MediaPlayback } from "./media";
import { useHTMLMediaPlayback } from "./useHTMLMediaPlayback";

/* ------------------------------------------------------------------ */
/* Types (move VideoPlayback next to MediaPlayback in your types file) */
/* ------------------------------------------------------------------ */

export interface VideoPlayback extends MediaPlayback {
    /** True while the video is fullscreen (standard API or iPhone native player) */
    isFullscreen: boolean;
    /** False when fullscreen is unavailable (unsupported browser, iframe without permission) */
    canFullscreen: boolean;
    /** Enters browser-native fullscreen. Must be called from a user action. */
    enterFullscreen(): Promise<void>;
}

// Safari/iOS-only members missing from the DOM typings
type WebkitVideo = HTMLVideoElement & {
    webkitEnterFullscreen?: () => void;
};

/* ------------------------------------------------------------------ */
/* Hook                                                                */
/* ------------------------------------------------------------------ */

/**
 * Video playback = shared media state + native fullscreen.
 *
 * Fullscreen is left to the browser: the <video> itself goes fullscreen, and
 * its native controls are switched on only for the duration. This hook
 * therefore owns the element's `controls` attribute, so consumers shouldn't
 * set it themselves.
 *
 *   const ref = useRef<HTMLVideoElement>(null);
 *   const playback = useHTMLVideoPlayback(ref);
 *   <video ref={ref} playsInline />
 */
export function useHTMLVideoPlayback(
    ref: RefObject<HTMLVideoElement | null>
): VideoPlayback {
    const media = useHTMLMediaPlayback(ref);
    const { togglePlayPause } = media;

    const [isFullscreen, setIsFullscreen] = useState(false);
    const [canFullscreen, setCanFullscreen] = useState(false);

    // Fullscreen availability + state sync
    useEffect(() => {
        const video = ref.current as WebkitVideo | null;
        if (!video) return;

        const hasStandard =
            typeof video.requestFullscreen === "function" &&
            document.fullscreenEnabled;
        const hasNative = typeof video.webkitEnterFullscreen === "function";
        setCanFullscreen(hasStandard || hasNative);

        // Standard API. Also fires for Esc and the browser's own exit gesture.
        const onFullscreenChange = () => {
            const active = document.fullscreenElement === video;
            video.controls = active;
            setIsFullscreen(active);
        };

        // iPhone: Apple's native player
        const onNativeBegin = () => {
            video.controls = true;
            setIsFullscreen(true);
        };
        const onNativeEnd = () => {
            video.controls = false;
            setIsFullscreen(false);
        };

        document.addEventListener("fullscreenchange", onFullscreenChange);
        video.addEventListener("webkitbeginfullscreen", onNativeBegin);
        video.addEventListener("webkitendfullscreen", onNativeEnd);
        return () => {
            document.removeEventListener(
                "fullscreenchange",
                onFullscreenChange
            );
            video.removeEventListener("webkitbeginfullscreen", onNativeBegin);
            video.removeEventListener("webkitendfullscreen", onNativeEnd);
        };
    }, [ref]);

    // Tap/click to toggle play/pause
    useEffect(() => {
        const video = ref.current;
        if (!video) return;

        const onClick = () => {
            // Native controls (fullscreen) already toggle on click: avoid a double toggle
            if (video.controls) return;
            void togglePlayPause();
        };

        video.addEventListener("click", onClick);
        return () => video.removeEventListener("click", onClick);
    }, [ref, togglePlayPause]);

    const enterFullscreen = useCallback(async () => {
        const video = ref.current as WebkitVideo | null;
        if (!video) return;

        // Native controls only exist while fullscreen. Set them before the
        // request so they are there from the first fullscreen frame (Firefox).
        video.controls = true;

        try {
            if (typeof video.requestFullscreen === "function") {
                await video.requestFullscreen();
                return;
            }
        } catch {
            // fall through to the iPhone native player, if available
        }

        try {
            if (typeof video.webkitEnterFullscreen === "function") {
                video.webkitEnterFullscreen();
                return;
            }
        } catch {
            // e.g. metadata not loaded yet
        }

        video.controls = false; // nothing worked: leave no half-state behind
    }, [ref]);

    return useMemo(
        () => ({ ...media, isFullscreen, canFullscreen, enterFullscreen }),
        [media, isFullscreen, canFullscreen, enterFullscreen]
    );
}
