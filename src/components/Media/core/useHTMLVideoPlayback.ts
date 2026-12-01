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

/**
 * Reactive video playback state and controller actions, extending {@link MediaPlayback}
 * with native browser fullscreen support.
 */
export interface VideoPlayback extends MediaPlayback {
    /** True while the video is fullscreen (standard API or iPhone native player). */
    isFullscreen: boolean;
    /** False when fullscreen is unavailable (unsupported browser, iframe without permission). */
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
 * React hook that connects to a native `<video>` HTML element ref, providing
 * shared {@link MediaPlayback} state and actions along with native fullscreen control.
 *
 * Fullscreen is delegated to the browser: the `<video>` element itself enters fullscreen
 * (via standard `requestFullscreen` or Safari/iOS `webkitEnterFullscreen`), and its native
 * `controls` attribute is enabled only while fullscreen is active. Because this hook owns
 * the element's `controls` attribute, consumers should not set `controls` themselves.
 *
 * @param ref - Ref object pointing to the HTML `<video>` element.
 * @returns Unified {@link VideoPlayback} state, media actions, and fullscreen helpers.
 *
 * @example
 * ```tsx
 * const videoRef = useRef<HTMLVideoElement>(null);
 * const playback = useHTMLVideoPlayback(videoRef);
 *
 * return (
 *     <div>
 *         <video ref={videoRef} src="/video.mp4" playsInline />
 *         {playback.canFullscreen && (
 *             <button type="button" onClick={() => playback.enterFullscreen()}>
 *                 Fullscreen
 *             </button>
 *         )}
 *     </div>
 * );
 * ```
 */
export function useHTMLVideoPlayback(
    ref: RefObject<HTMLVideoElement | null>
): VideoPlayback {
    const media = useHTMLMediaPlayback(ref);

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
