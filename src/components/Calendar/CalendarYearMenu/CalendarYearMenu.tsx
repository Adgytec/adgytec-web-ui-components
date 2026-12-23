import { today } from "@internationalized/date";
import { useMemo } from "react";
import { useDateFormatter } from "react-aria";
import { CalendarMenu } from "../CalendarMenu";
import { useCalendarState, type YearItem } from "../core";
import { getYears } from "../core/dates";
import { useDateFieldLabel } from "../core/useDateFieldLabel";

/**
 * Props for the {@link CalendarYearMenu} component.
 */
export interface CalendarYearMenuProps {
    /** Called after a year is chosen, to return to the calendar view. */
    onSelection: () => void;
}

/**
 * A list to pick a year, from the years the calendar allows.
 */
export const CalendarYearMenu: React.FC<CalendarYearMenuProps> = ({
    onSelection,
}) => {
    const state = useCalendarState();
    const { focusedDate, timeZone, minValue, maxValue } = state;
    const label = useDateFieldLabel("year");
    const formatter = useDateFormatter({
        year: "numeric",
        calendar: focusedDate.calendar.identifier,
        timeZone,
    });

    const { items, focusedIndex } = useMemo(() => {
        const { years, focusedIndex } = getYears({
            focusedDate,
            currentYear: today(timeZone).year,
            minValue,
            maxValue,
        });

        return {
            focusedIndex,
            items: years.map(
                (date, id): YearItem => ({
                    id,
                    formatted: formatter.format(date.toDate(timeZone)),
                })
            ),
        };
    }, [focusedDate, timeZone, minValue, maxValue, formatter]);

    return (
        <CalendarMenu
            label={label}
            items={items}
            selectedId={focusedIndex}
            onSelect={(index) => {
                state.setFocusedDate(
                    focusedDate.add({ years: index - focusedIndex })
                );
                onSelection();
            }}
        />
    );
};
