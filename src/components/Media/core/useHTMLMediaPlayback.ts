import { type RefObject, useEffect, useMemo, useRef, useState } from "react";
import type { BufferRange } from "@/components/ProgressSlider";
import { getMuteAction } from "./labels";
import type {
    MediaPlayback,
    MediaPlaybackActions,
    MediaPlaybackState,
} from "./media";
import { NETWORK_NO_SOURCE, readStatus } from "./status";

const DEFAULT_UNMUTE_VOLUME = 0.1;

/* ------------------------------------------------------------------ */
/* TimeRanges -> BufferRange[]                                         */
/* ------------------------------------------------------------------ */

/**
 * Converts a DOM `TimeRanges` snapshot into plain {@link BufferRange} objects,
 * fusing ranges separated by tiny gaps (MSE-based playback often reports many fragments).
 *
 * @param ranges - The DOM `TimeRanges` collection from a media element.
 * @param mergeGap - Maximum distance in seconds between consecutive ranges to be merged. Defaults to 0.3s.
 * @returns An array of merged {@link BufferRange} intervals.
 */
export function timeRangesToArray(
    ranges: TimeRanges,
    mergeGap = 0.3 // seconds
): BufferRange[] {
    const out: BufferRange[] = [];
    for (let i = 0; i < ranges.length; i++) {
        const start = ranges.start(i);
        const end = ranges.end(i);
        const last = out.at(-1);
        if (last && start - last.end <= mergeGap) {
            last.end = Math.max(last.end, end);
        } else {
            out.push({ start, end });
        }
    }
    return out;
}

/**
 * Compares two {@link BufferRange} lists to check if they have identical intervals.
 */
function sameRanges(a: BufferRange[], b: BufferRange[]) {
    return (
        a.length === b.length &&
        a.every((r, i) => r.start === b[i].start && r.end === b[i].end)
    );
}

/* ------------------------------------------------------------------ */
/* State reading                                                       */
/* ------------------------------------------------------------------ */

const EVENTS = [
    "loadstart",
    "emptied",
    "loadedmetadata",
    "durationchange",
    "canplay",
    "playing",
    "waiting",
    "play",
    "pause",
    "ended",
    "timeupdate",
    "seeking",
    "seeked",
    "progress",
    "ratechange",
    "volumechange",
    "error",
] as const;

const INITIAL_STATE: MediaPlaybackState = {
    buffered: [],
    currentTime: 0,
    duration: 0,
    ended: false,
    muted: false,
    paused: true,
    playbackRate: 1,
    volume: 1,
    status: "idle",
};

/**
 * Reads the element into a new state, reusing the previous object when nothing
 * changed (so React bails out) and the previous `buffered` array when the
 * ranges are identical (so memoized children don't re-render).
 */
function reconcile(
    prev: MediaPlaybackState,
    el: HTMLMediaElement,
    sourcesFailed: boolean
): MediaPlaybackState {
    const ranges = timeRangesToArray(el.buffered);

    const next: MediaPlaybackState = {
        buffered: sameRanges(prev.buffered, ranges) ? prev.buffered : ranges,
        currentTime: el.currentTime,
        // NaN before metadata loads
        duration: Number.isNaN(el.duration) ? 0 : el.duration,
        ended: el.ended,
        muted: el.muted,
        paused: el.paused,
        playbackRate: el.playbackRate,
        volume: el.volume,
        status: readStatus(el, sourcesFailed),
    };

    const unchanged = (Object.keys(next) as (keyof MediaPlaybackState)[]).every(
        (key) => Object.is(next[key], prev[key])
    );
    return unchanged ? prev : next;
}

/* ------------------------------------------------------------------ */
/* Hook                                                                */
/* ------------------------------------------------------------------ */

/**
 * React hook that connects to a native `<audio>` or `<video>` HTML media element ref,
 * providing reactive {@link MediaPlaybackState} and stable {@link MediaPlaybackActions}.
 *
 * Note: With only a `ref`, the media element must be rendered on the component's initial mount and
 * not be replaced, because a ref does not report a change. Pass the `element` as well, held in state,
 * to follow one that is mounted later or replaced.
 *
 * @param ref - Ref object pointing to the HTML media element.
 * @param element - The element the ref points at, when it can change.
 * @returns Unified {@link MediaPlayback} state and controller actions.
 *
 * @example
 * ```tsx
 * const audioRef = useRef<HTMLAudioElement>(null);
 * const playback = useHTMLMediaPlayback(audioRef);
 *
 * return (
 *     <div>
 *         <audio ref={audioRef} src="/audio.mp3" />
 *         <button onClick={() => playback.togglePlayPause()}>
 *             {playback.paused ? "Play" : "Pause"}
 *         </button>
 *         <span>{playback.currentTime} / {playback.duration}</span>
 *     </div>
 * );
 * ```
 */
export function useHTMLMediaPlayback(
    ref: RefObject<HTMLMediaElement | null>,
    element?: HTMLMediaElement | null
): MediaPlayback {
    const [state, setState] = useState<MediaPlaybackState>(INITIAL_STATE);
    // The element has settled without a source it can play
    const sourcesFailed = useRef(false);

    useEffect(() => {
        const el = element ?? ref.current;
        if (!el) return;

        const sync = () => {
            setState((prev) => reconcile(prev, el, sourcesFailed.current));
        };

        const onLoadStart = () => {
            sourcesFailed.current = false;
        };

        // Being without a source is momentary while the element picks one, so
        // it counts as a failure only once the current task is over
        let timer: ReturnType<typeof setTimeout> | undefined;
        const checkSources = () => {
            clearTimeout(timer);
            timer = setTimeout(() => {
                sourcesFailed.current = el.networkState === NETWORK_NO_SOURCE;
                sync();
            });
        };

        // The error of a <source> does not bubble, but it can be captured
        const onSourceError = (e: Event) => {
            if (e.target !== el) checkSources();
        };

        sourcesFailed.current = false;
        sync(); // pick up whatever the element already has (cached, autoplay, etc.)
        checkSources(); // the sources may have failed before this ran

        el.addEventListener("loadstart", onLoadStart);
        el.addEventListener("error", onSourceError, true);
        for (const e of EVENTS) el.addEventListener(e, sync);

        return () => {
            clearTimeout(timer);
            el.removeEventListener("loadstart", onLoadStart);
            el.removeEventListener("error", onSourceError, true);
            for (const e of EVENTS) el.removeEventListener(e, sync);
        };
    }, [ref, element]);

    // Actions read ref.current when called, so they are stable and null-safe
    const actions = useMemo<MediaPlaybackActions>(() => {
        // play() rejects on AbortError (interrupted by pause()) or when autoplay
        // is blocked. Element events already reflect the real state, so swallow it.
        const play = async () => {
            try {
                await ref.current?.play();
            } catch {
                /* noop */
            }
        };

        const pause = () => ref.current?.pause();

        const mute = () => {
            const el = ref.current;
            if (el) el.muted = true;
        };

        const unmute = () => {
            const el = ref.current;
            if (!el) return;

            el.muted = false;
            if (el.volume === 0) {
                el.volume = DEFAULT_UNMUTE_VOLUME;
            }
        };

        return {
            getCurrentTime: () => ref.current?.currentTime ?? 0,
            load: () => {
                const el = ref.current;
                if (!el) return;

                const failed = el.error !== null || sourcesFailed.current;
                const { currentTime, paused } = el;

                el.load();
                if (!failed) return;

                // Retrying goes on from where it failed. Before the metadata is
                // loaded, this sets the position the media will start at.
                if (currentTime > 0) el.currentTime = currentTime;
                if (!paused) void play();
            },
            play,
            pause,
            togglePlayPause: async () => {
                const el = ref.current;
                if (!el) return;

                if (el.paused) await play();
                else el.pause();
            },

            seekTo: (time) => {
                const el = ref.current;
                if (!el || Number.isNaN(time)) return;

                const max = Number.isFinite(el.duration) ? el.duration : time;
                el.currentTime = Math.min(Math.max(0, time), max);
                // `seeking` fires asynchronously; commit now so a scrubbing
                // slider doesn't flash back to the old position
                setState((prev) => reconcile(prev, el, sourcesFailed.current));
            },
            setPlaybackRate: (rate) => {
                const el = ref.current;
                if (!el || !Number.isFinite(rate) || rate <= 0) return;

                el.playbackRate = rate;
                // Loading resets the rate to the default one
                el.defaultPlaybackRate = rate;
            },

            mute,
            unmute,
            toggleMuteUnmute: () => {
                const el = ref.current;
                if (el) getMuteAction(el) === "unmute" ? unmute() : mute();
            },

            setVolume: (value) => {
                const el = ref.current;
                if (!el || Number.isNaN(value)) return;

                el.volume = Math.min(1, Math.max(0, value));
            },
        };
    }, [ref]);

    return useMemo(() => ({ ...state, ...actions }), [state, actions]);
}
