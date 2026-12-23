import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
    formatSpokenTime,
    formatTime,
} from "../src/components/Media/core/duration.ts";
import {
    getSeekStep,
    handleMediaKeyDown,
} from "../src/components/Media/core/keyboard.ts";
import {
    getMuteAction,
    getPlayPauseAction,
} from "../src/components/Media/core/labels.ts";
import { readStatus } from "../src/components/Media/core/status.ts";
import { timeRangesToArray } from "../src/components/Media/core/useHTMLMediaPlayback.ts";

describe("formatTime", () => {
    it("shows minutes and seconds, and hours when there are any", () => {
        assert.equal(formatTime(65), "01:05");
        assert.equal(formatTime(3725), "01:02:05");
    });

    it("treats values that are not a time as zero", () => {
        for (const value of [Number.NaN, Number.POSITIVE_INFINITY, -1]) {
            assert.equal(formatTime(value), "00:00");
        }
    });
});

describe("formatSpokenTime", () => {
    it("says the units that are not zero", () => {
        assert.equal(formatSpokenTime(65, "en"), "1 minute, 5 seconds");
        assert.equal(
            formatSpokenTime(3725, "en"),
            "1 hour, 2 minutes, 5 seconds"
        );
        assert.equal(formatSpokenTime(3600, "en"), "1 hour");
    });

    it("says zero seconds for no time", () => {
        assert.equal(formatSpokenTime(0, "en"), "0 seconds");
        assert.equal(formatSpokenTime(Number.NaN, "en"), "0 seconds");
    });

    it("speaks the language of the locale", () => {
        assert.equal(formatSpokenTime(60, "fr"), "1 minute");
        assert.equal(
            formatSpokenTime(2, "fr").replace(/\s/, " "),
            "2 secondes"
        );
    });
});

describe("timeRangesToArray", () => {
    const ranges = (list: Array<[number, number]>) =>
        ({
            length: list.length,
            start: (i: number) => list[i][0],
            end: (i: number) => list[i][1],
        }) as TimeRanges;

    it("joins ranges with a tiny gap and keeps the others apart", () => {
        assert.deepEqual(
            timeRangesToArray(
                ranges([
                    [0, 5],
                    [5.2, 8],
                    [20, 30],
                ])
            ),
            [
                { start: 0, end: 8 },
                { start: 20, end: 30 },
            ]
        );
    });
});

describe("readStatus", () => {
    const element = (state: object) =>
        ({
            error: null,
            networkState: 1,
            readyState: 4,
            paused: true,
            ended: false,
            ...state,
        }) as Parameters<typeof readStatus>[0];

    it("is an error once every source has failed, and not before", () => {
        assert.equal(readStatus(element({ networkState: 3 })), "idle");
        assert.equal(readStatus(element({ networkState: 3 }), true), "error");
    });

    it("tells loading, buffering and ready apart", () => {
        assert.equal(
            readStatus(element({ networkState: 2, readyState: 0 })),
            "loading"
        );
        assert.equal(
            readStatus(element({ paused: false, readyState: 2 })),
            "buffering"
        );
        assert.equal(readStatus(element({ readyState: 2 })), "ready");
        assert.equal(readStatus(element({ error: {} })), "error");
    });
});

describe("handleMediaKeyDown", () => {
    const press = (key: string, event = {}, playback = {}) => {
        const calls: string[] = [];
        const log =
            (name: string) =>
            (...args: unknown[]) => {
                calls.push([name, ...args].join(" "));
            };
        const handled = handleMediaKeyDown(
            {
                key,
                repeat: false,
                altKey: false,
                ctrlKey: false,
                metaKey: false,
                preventDefault: log("preventDefault"),
                ...event,
            },
            {
                currentTime: 100,
                duration: 600,
                volume: 0.5,
                muted: false,
                status: "ready",
                seekTo: log("seekTo"),
                setVolume: log("setVolume"),
                unmute: log("unmute"),
                toggleMuteUnmute: log("toggleMute"),
                load: log("load"),
                togglePlayPause: async () => log("toggle")(),
                ...playback,
            },
            log("fullscreen")
        );
        return { handled, calls };
    };

    it("leaves browser shortcuts alone", () => {
        for (const [key, event] of [
            ["ArrowLeft", { altKey: true }],
            ["f", { ctrlKey: true }],
            ["m", { metaKey: true }],
        ] as const) {
            assert.deepEqual(press(key, event), { handled: false, calls: [] });
        }
    });

    it("does not repeat a toggle while its key is held", () => {
        assert.deepEqual(press(" ", { repeat: true }).calls, [
            "preventDefault",
        ]);
        assert.deepEqual(press("m", { repeat: true }).calls, []);
        assert.deepEqual(press("f", { repeat: true }).calls, []);
    });

    it("repeats seeking while the key is held", () => {
        assert.ok(
            press("ArrowRight", { repeat: true }).calls.includes("seekTo 105")
        );
    });

    it("seeks in smaller steps in short media", () => {
        assert.equal(getSeekStep(30), 1);
        assert.equal(getSeekStep(60), 5);
        assert.ok(
            press(
                "ArrowLeft",
                {},
                { currentTime: 10, duration: 30 }
            ).calls.includes("seekTo 9")
        );
    });

    it("unmutes when the volume is raised, not when it is lowered", () => {
        assert.deepEqual(press("ArrowUp", {}, { muted: true }).calls, [
            "preventDefault",
            "unmute",
            "setVolume 0.55",
        ]);
        assert.deepEqual(press("ArrowDown", {}, { muted: true }).calls, [
            "preventDefault",
            "setVolume 0.45",
        ]);
    });

    it("loads again after an error", () => {
        assert.deepEqual(press("Enter", {}, { status: "error" }).calls, [
            "preventDefault",
            "load",
        ]);
    });
});

describe("button actions", () => {
    it("names what pressing play/pause does", () => {
        const state = { status: "ready", ended: false, paused: true } as const;
        assert.equal(getPlayPauseAction(state), "play");
        assert.equal(getPlayPauseAction({ ...state, paused: false }), "pause");
        assert.equal(getPlayPauseAction({ ...state, ended: true }), "replay");
        assert.equal(
            getPlayPauseAction({ ...state, status: "error" }),
            "retry"
        );
    });

    it("counts volume 0 as muted", () => {
        assert.equal(getMuteAction({ muted: false, volume: 0.5 }), "mute");
        assert.equal(getMuteAction({ muted: false, volume: 0 }), "unmute");
        assert.equal(getMuteAction({ muted: true, volume: 0.5 }), "unmute");
    });
});
