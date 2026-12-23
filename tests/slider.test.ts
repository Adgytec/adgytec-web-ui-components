import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getIconPlacement } from "../src/components/Input/Slider/Slider/iconPlacement.ts";
import { getThumbHitAreas } from "../src/components/Input/Slider/SliderBase/hitArea.ts";
import {
    calcStops,
    checkInActiveRange,
    isSameValue,
    shouldHide,
    snapValueToStep,
} from "../src/components/Input/Slider/SliderStops/core.ts";

const stops = (options: Partial<Parameters<typeof calcStops>[0]>) =>
    calcStops({ minValue: 0, maxValue: 100, step: 10, ...options }).map(
        ({ stopValue }) => stopValue
    );

describe("calcStops", () => {
    it("shows a stop for each of ten steps by default", () => {
        assert.equal(stops({}).length, 11);
    });

    it("shows only the ends when there are more than maxStops", () => {
        assert.deepEqual(stops({ maxStops: 10 }), [0, 100]);
        assert.deepEqual(stops({ maxValue: 11, step: 1 }), [0, 11]);
        assert.equal(stops({ maxStops: 11 }).length, 11);
    });

    it("ends at the last value that can be reached", () => {
        assert.deepEqual(stops({ maxValue: 10, step: 3 }), [0, 3, 6, 9]);
        assert.deepEqual(
            stops({ maxValue: 10, step: 3, showInBetweenSteps: false }),
            [0, 9]
        );
    });

    it("shows one stop when there is one value", () => {
        for (const showInBetweenSteps of [true, false]) {
            assert.deepEqual(stops({ maxValue: 5, showInBetweenSteps }), [0]);
            assert.deepEqual(stops({ maxValue: 0, showInBetweenSteps }), [0]);
        }
    });

    it("keeps decimals clean", () => {
        assert.deepEqual(
            stops({ maxValue: 0.5, step: 0.1 }),
            [0, 0.1, 0.2, 0.3, 0.4, 0.5]
        );
    });

    it("has no stops for a step or range that makes no sense", () => {
        assert.deepEqual(stops({ step: 0 }), []);
        assert.deepEqual(stops({ maxValue: -1 }), []);
    });
});

describe("snapValueToStep", () => {
    it("rounds to the nearest step inside the range", () => {
        const snap = (value: number) =>
            snapValueToStep({ value, minValue: 0, maxValue: 10, step: 3 });
        assert.equal(snap(4), 3);
        assert.equal(snap(5), 6);
        assert.equal(snap(10), 9);
        assert.equal(snap(-4), 0);
    });
});

describe("isSameValue", () => {
    it("ignores the rounding errors of decimals only", () => {
        assert.ok((0.2 - 0.1) / (0.3 - 0.1) !== 0.5);
        assert.ok(isSameValue((0.2 - 0.1) / (0.3 - 0.1), 0.5));
        assert.ok(!isSameValue(0.5001, 0.5));
    });
});

describe("getThumbHitAreas", () => {
    const areas = (...values: number[]) =>
        getThumbHitAreas({ values, minValue: 0, maxValue: 10, step: 3 });

    it("gives each of two thumbs at the same value its own side", () => {
        assert.deepEqual(areas(3, 3), ["start", "end"]);
    });

    it("leaves thumbs at different values alone", () => {
        assert.deepEqual(areas(3, 6), []);
        assert.deepEqual(areas(3), []);
    });

    it("keeps only the thumb that can move at either end", () => {
        assert.deepEqual(areas(0, 0), ["none", undefined]);
        assert.deepEqual(areas(9, 9), [undefined, "none"]);
    });
});

describe("stops of a centered slider", () => {
    const range = { slider: "centered", midValue: 0, stopValue: 5 } as const;

    it("are active between the middle and the thumb", () => {
        const active = (firstThumbValue: number) =>
            checkInActiveRange({
                ...range,
                firstThumbValue,
                secondThumbValue: Number.NaN,
            });
        assert.equal(active(10), true);
        assert.equal(active(-10), false);
    });

    it("are hidden in the middle", () => {
        assert.equal(shouldHide({ ...range, stopValue: 0 }), true);
        assert.equal(shouldHide(range), false);
    });
});

describe("getIconPlacement", () => {
    const place = (thumbPercent: number, trackLength = 400) =>
        getIconPlacement({ thumbPercent, iconSize: 24, trackLength });

    it("moves the icon to the thumb when the active track is too short", () => {
        assert.equal(place(0.5)?.place, "track");
        assert.equal(place(0.05)?.place, "thumb");
    });

    it("covers the stops under the icon", () => {
        const track = place(0.5);
        assert.ok(track && track.start <= 0 && track.end < 0.1);
        const thumb = place(0.05);
        assert.ok(thumb && thumb.start > 0.05 && thumb.end < 0.15);
    });

    it("has no place for an icon on a short track", () => {
        assert.equal(place(0.5, 71), undefined);
        assert.equal(place(0.5, 0), undefined);
        assert.ok(place(0.5, 72));
    });
});
