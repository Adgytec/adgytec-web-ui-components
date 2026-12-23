import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
    BuddhistCalendar,
    CalendarDate,
    HebrewCalendar,
    JapaneseCalendar,
    PersianCalendar,
    toCalendar,
} from "@internationalized/date";
import {
    getYears,
    isMonthInvalid,
    isYearInvalid,
} from "../src/components/Calendar/core/dates.ts";

const focused = new CalendarDate(2026, 3, 15);
const currentYear = 2026;

describe("getYears", () => {
    it("goes from 1900 to a hundred years from now without limits", () => {
        const { years, focusedIndex } = getYears({
            focusedDate: focused,
            currentYear,
        });
        assert.equal(years[0].year, 1900);
        assert.equal(years.at(-1)?.year, 2126);
        assert.equal(years[focusedIndex].year, 2026);
    });

    it("keeps to the limits", () => {
        const { years } = getYears({
            focusedDate: focused,
            currentYear,
            minValue: new CalendarDate(2024, 11, 30),
            maxValue: new CalendarDate(2027, 1, 1),
        });
        assert.deepEqual(
            years.map((date) => date.year),
            [2024, 2025, 2026, 2027]
        );
    });

    for (const calendar of [
        new BuddhistCalendar(),
        new PersianCalendar(),
        new HebrewCalendar(),
    ]) {
        it(`has the focused year in the ${calendar.identifier} calendar`, () => {
            const focusedDate = toCalendar(focused, calendar);
            const { years, focusedIndex } = getYears({
                focusedDate,
                currentYear,
            });
            assert.equal(years[focusedIndex].year, focusedDate.year);
            assert.ok(years.length >= 226 && years.length <= 229);
        });
    }

    it("counts on when the era changes", () => {
        const focusedDate = toCalendar(focused, new JapaneseCalendar());
        const { years, focusedIndex } = getYears({ focusedDate, currentYear });
        assert.equal(years[focusedIndex].era, "reiwa");
        assert.equal(years[focusedIndex].year, focusedDate.year);
        assert.equal(years[focusedIndex - 20].era, "heisei");
    });

    it("has the focused year when that is outside the default years", () => {
        const { years, focusedIndex } = getYears({
            focusedDate: new CalendarDate(1850, 6, 1),
            currentYear,
        });
        assert.equal(years[focusedIndex].year, 1850);
    });
});

describe("months and years outside the limits", () => {
    const limits = {
        minValue: new CalendarDate(2026, 3, 31),
        maxValue: new CalendarDate(2026, 5, 1),
    };

    it("are invalid when no date in them is allowed", () => {
        assert.equal(
            isMonthInvalid(new CalendarDate(2026, 2, 10), limits),
            true
        );
        assert.equal(
            isMonthInvalid(new CalendarDate(2026, 6, 10), limits),
            true
        );
        assert.equal(isYearInvalid(new CalendarDate(2025, 4, 1), limits), true);
        assert.equal(isYearInvalid(new CalendarDate(2027, 4, 1), limits), true);
    });

    it("are valid when one date in them is", () => {
        assert.equal(
            isMonthInvalid(new CalendarDate(2026, 3, 1), limits),
            false
        );
        assert.equal(
            isMonthInvalid(new CalendarDate(2026, 5, 31), limits),
            false
        );
        assert.equal(
            isYearInvalid(new CalendarDate(2026, 12, 31), limits),
            false
        );
        assert.equal(isYearInvalid(focused, {}), false);
    });
});
