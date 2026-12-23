/** Gap between the parts of the track, `--_track-gap` in the styles. */
const TRACK_GAP = 16;

/** Distance from the center of the thumb to an icon attached to it. */
const THUMB_ICON_OFFSET = 10;

/** Half the size of a stop, so that one is covered when it only touches the icon. */
const STOP_RADIUS = 2;

export interface IconPlacement {
    /** At the start of the active track, or attached to the thumb when that is too short. */
    place: "track" | "thumb";
    /** The part of the track under the icon, as offsets (0 to 1) along it. */
    start: number;
    end: number;
}

/**
 * Works out where the icon of a slider goes.
 *
 * @returns The placement, or `undefined` when the track is too short for an icon.
 */
export function getIconPlacement({
    thumbPercent,
    iconSize,
    trackLength,
}: {
    thumbPercent: number;
    iconSize: number;
    trackLength: number;
}): IconPlacement | undefined {
    const iconSpace = iconSize + TRACK_GAP / 2;
    if (trackLength < 2 * iconSpace + TRACK_GAP / 2) return undefined;

    const place = thumbPercent > iconSpace / trackLength ? "track" : "thumb";
    const start =
        place === "track" ? 0 : thumbPercent + THUMB_ICON_OFFSET / trackLength;

    return {
        place,
        start: start - STOP_RADIUS / trackLength,
        end: start + (iconSize + STOP_RADIUS) / trackLength,
    };
}
