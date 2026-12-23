import type { MediaPlayback } from "./media";

/** How much one press of a volume key changes the volume. */
const VOLUME_STEP = 0.05;

/** Media shorter than this, in seconds, is seeked in smaller steps. */
const SHORT_MEDIA = 60;

/** The shortcuts of a player, in the format of `aria-keyshortcuts`. */
export const MEDIA_KEY_SHORTCUTS =
    "Space Enter ArrowLeft ArrowRight ArrowUp ArrowDown M";

/** Seconds one press of a seek key moves: 5, or 1 for media under a minute. */
export function getSeekStep(duration: number): number {
    return duration > 0 && duration < SHORT_MEDIA ? 1 : 5;
}

/**
 * Minimal keyboard event interface shared between React DOM and React Aria events.
 */
export interface MediaKeyEvent {
    key: string;
    repeat: boolean;
    altKey: boolean;
    ctrlKey: boolean;
    metaKey: boolean;
    preventDefault(): void;
}

/** Whether the key is part of a browser or system shortcut, such as `Alt` + `ArrowLeft`. */
export function hasModifier(
    e: Pick<MediaKeyEvent, "altKey" | "ctrlKey" | "metaKey">
): boolean {
    return e.altKey || e.ctrlKey || e.metaKey;
}

/**
 * Handles the shared media keyboard shortcuts: play, pause or retry, seek, volume, mute
 * and, when `enterFullscreen` is given, fullscreen.
 *
 * Keys held with `Alt`, `Ctrl` or `Meta` are left to the browser. Holding a key down
 * repeats seeking and volume, but not the toggles.
 *
 * @returns `true` if the key event matched a media shortcut; otherwise `false`.
 */
export function handleMediaKeyDown(
    e: MediaKeyEvent,
    playback: Pick<
        MediaPlayback,
        | "currentTime"
        | "duration"
        | "seekTo"
        | "volume"
        | "muted"
        | "setVolume"
        | "unmute"
        | "toggleMuteUnmute"
        | "status"
        | "load"
        | "togglePlayPause"
    >,
    enterFullscreen?: () => void
): boolean {
    if (hasModifier(e)) return false;

    switch (e.key.toLowerCase()) {
        case " ":
        case "enter":
            e.preventDefault();
            if (e.repeat) return true;
            if (playback.status === "error") {
                playback.load();
            } else {
                void playback.togglePlayPause();
            }
            return true;

        case "arrowright":
            e.preventDefault();
            playback.seekTo(
                playback.currentTime + getSeekStep(playback.duration)
            );
            return true;

        case "arrowleft":
            e.preventDefault();
            playback.seekTo(
                playback.currentTime - getSeekStep(playback.duration)
            );
            return true;

        case "arrowup":
            e.preventDefault();
            if (playback.muted) playback.unmute();
            playback.setVolume(playback.volume + VOLUME_STEP);
            return true;

        case "arrowdown":
            e.preventDefault();
            playback.setVolume(playback.volume - VOLUME_STEP);
            return true;

        case "m":
            if (!e.repeat) playback.toggleMuteUnmute();
            return true;

        case "f":
            if (!enterFullscreen) return false;
            if (!e.repeat) enterFullscreen();
            return true;

        default:
            return false;
    }
}
