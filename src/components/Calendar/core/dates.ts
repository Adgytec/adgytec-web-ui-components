import {
    CalendarDate,
    type DateValue,
    endOfMonth,
    endOfYear,
    startOfMonth,
    startOfYear,
    toCalendar,
    toCalendarDate,
} from "@internationalized/date";
import { defaultMaxYearIncrement, defaultMinYear } from "./yearLimits";

/** The dates a calendar allows. */
export interface DateLimits {
    minValue?: DateValue | null;
    maxValue?: DateValue | null;
}

const isOutside = (
    start: CalendarDate,
    end: CalendarDate,
    { minValue, maxValue }: DateLimits
): boolean =>
    (minValue != null && end.compare(toCalendarDate(minValue)) < 0) ||
    (maxValue != null && start.compare(toCalendarDate(maxValue)) > 0);

/** Whether no date in the year of `date` is allowed. */
export const isYearInvalid = (date: CalendarDate, limits: DateLimits) =>
    isOutside(startOfYear(date), endOfYear(date), limits);

/** Whether no date in the month of `date` is allowed. */
export const isMonthInvalid = (date: CalendarDate, limits: DateLimits) =>
    isOutside(startOfMonth(date), endOfMonth(date), limits);

/**
 * Lists the years to choose from, each as its first day.
 *
 * Without limits, they go from {@link defaultMinYear} to {@link defaultMaxYearIncrement}
 * years from now. Those are Gregorian years, so they are converted to the calendar of
 * `focusedDate`: the year 2026 is 2569 in the Buddhist calendar. The year of `focusedDate`
 * is always in the list.
 *
 * @returns The years, and the index of the year of `focusedDate`.
 */
export const getYears = ({
    focusedDate,
    currentYear,
    minValue,
    maxValue,
}: DateLimits & {
    focusedDate: CalendarDate;
    /** The current year in the Gregorian calendar. */
    currentYear: number;
}): { years: CalendarDate[]; focusedIndex: number } => {
    const inCalendar = (date: DateValue) =>
        toCalendar(toCalendarDate(date), focusedDate.calendar);

    let first = inCalendar(minValue ?? new CalendarDate(defaultMinYear, 1, 1));
    if (first.compare(focusedDate) > 0) first = focusedDate;

    let last = inCalendar(
        maxValue ??
            new CalendarDate(currentYear + defaultMaxYearIncrement, 12, 31)
    );
    if (last.compare(focusedDate) < 0) last = focusedDate;

    const start = startOfYear(first);
    const years: CalendarDate[] = [];
    let focusedIndex = 0;

    for (
        let date = start;
        date.compare(last) <= 0;
        date = start.add({ years: years.length })
    ) {
        if (date.compare(focusedDate) <= 0) focusedIndex = years.length;
        years.push(date);
    }

    return { years, focusedIndex };
};
