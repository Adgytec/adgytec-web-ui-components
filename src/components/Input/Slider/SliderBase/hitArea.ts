import { snapValueToStep } from "../SliderStops/core";

/** The side of a thumb that can be pressed. */
export type ThumbHitArea = "start" | "end" | "none";

/**
 * Works out where the thumbs of a range can be pressed when both are at the same value.
 *
 * Thumbs can't pass each other, so the one on top could only be moved one way. Each takes
 * the presses on the side it can move to instead. At either end of the track only one of
 * the two can move, so the other one takes none.
 *
 * @returns The hit area of each thumb, `undefined` for all of it.
 */
export const getThumbHitAreas = ({
    values,
    minValue,
    maxValue,
    step,
}: {
    values: number[];
    minValue: number;
    maxValue: number;
    step: number;
}): Array<ThumbHitArea | undefined> => {
    const [start, end] = values;
    if (end === undefined || start !== end) return [];

    const lastValue = snapValueToStep({
        value: maxValue,
        minValue,
        maxValue,
        step,
    });
    if (start <= minValue) return ["none", undefined];
    if (end >= lastValue) return [undefined, "none"];
    return ["start", "end"];
};
