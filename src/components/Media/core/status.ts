import type { MediaPlaybackState } from "./media";

// Values of the HTMLMediaElement constants, so this also runs outside a browser
const NETWORK_EMPTY = 0;
const NETWORK_LOADING = 2;
export const NETWORK_NO_SOURCE = 3;
const HAVE_NOTHING = 0;
const HAVE_FUTURE_DATA = 3;

/** The parts of a media element its status depends on. */
export type MediaStatusSource = Pick<
    HTMLMediaElement,
    "error" | "networkState" | "readyState" | "paused" | "ended"
>;

/**
 * Derives the high-level {@link MediaPlaybackState.status} from an HTML media element's ready and network states.
 *
 * @param el - The media element.
 * @param sourcesFailed - Whether the element has settled without a usable source. An
 * element whose `<source>` children all fail has no `error`, and it is briefly without
 * a source on every load too, so the network state alone does not tell the two apart.
 */
export function readStatus(
    el: MediaStatusSource,
    sourcesFailed = false
): MediaPlaybackState["status"] {
    if (el.error) return "error";
    if (el.networkState === NETWORK_NO_SOURCE) {
        return sourcesFailed ? "error" : "idle";
    }
    if (el.networkState === NETWORK_EMPTY) return "idle";
    if (el.readyState === HAVE_NOTHING) {
        return el.networkState === NETWORK_LOADING ? "loading" : "idle";
    }
    if (!el.paused && !el.ended && el.readyState < HAVE_FUTURE_DATA) {
        return "buffering";
    }
    return "ready";
}
