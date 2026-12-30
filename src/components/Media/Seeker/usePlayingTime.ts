import { useEffect, useState } from "react";
import type { SeekerPlayback } from "./types";

/**
 * The position of playing media, read on every frame, and `null` while it is paused.
 *
 * @param playback - The playback to follow.
 * @param step - The smallest change that shows, in seconds. Smaller ones do not render.
 * @returns The position, and a setter for when it jumps.
 */
export function usePlayingTime(
    { paused, getCurrentTime }: SeekerPlayback,
    step: number
) {
    const [time, setTime] = useState<number | null>(null);

    useEffect(() => {
        if (paused || !getCurrentTime) return;

        let raf = 0;
        const tick = () => {
            setTime(Math.round(getCurrentTime() / step) * step);
            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => {
            cancelAnimationFrame(raf);
            setTime(null);
        };
    }, [paused, getCurrentTime, step]);

    return [time, setTime] as const;
}
