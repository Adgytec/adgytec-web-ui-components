import type { MediaPlayback } from "./media";

/**
 * Minimal keyboard event interface shared between React DOM and React Aria events.
 */
export interface MediaKeyEvent {
    key: string;
    preventDefault(): void;
}

/**
 * Handles shared media playback keyboard shortcuts (play/pause/retry, seek ±5s, volume ±0.01, mute toggle).
 *
 * @returns `true` if the key event matched a media shortcut; otherwise `false`.
 */
export function handleMediaKeyDown(
    e: MediaKeyEvent,
    playback: Pick<
        MediaPlayback,
        | "currentTime"
        | "seekTo"
        | "volume"
        | "setVolume"
        | "toggleMuteUnmute"
        | "status"
        | "load"
        | "togglePlayPause"
    >
): boolean {
    switch (e.key.toLowerCase()) {
        case " ":
        case "enter":
            e.preventDefault();
            if (playback.status === "error") {
                playback.load();
            } else {
                void playback.togglePlayPause();
            }
            return true;

        case "arrowright":
            e.preventDefault();
            playback.seekTo(playback.currentTime + 5);
            return true;

        case "arrowleft":
            e.preventDefault();
            playback.seekTo(playback.currentTime - 5);
            return true;

        case "arrowup":
            e.preventDefault();
            playback.setVolume(playback.volume + 0.01);
            return true;

        case "arrowdown":
            e.preventDefault();
            playback.setVolume(playback.volume - 0.01);
            return true;

        case "m":
            playback.toggleMuteUnmute();
            return true;

        default:
            return false;
    }
}
