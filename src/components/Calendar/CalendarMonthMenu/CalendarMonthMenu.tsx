import { useDateFormatter } from "react-aria";
import { CalendarMenu } from "../CalendarMenu";
import { type MonthItem, useCalendarState } from "../core";
import { isMonthInvalid } from "../core/dates";
import { useDateFieldLabel } from "../core/useDateFieldLabel";

/**
 * Props for the {@link CalendarMonthMenu} component.
 */
export interface CalendarMonthMenuProps {
    /** Called after a month is chosen, to return to the calendar view. */
    onSelection: () => void;
}

/**
 * A list to pick a month of the shown year. Months without any allowed date are disabled.
 */
export const CalendarMonthMenu: React.FC<CalendarMonthMenuProps> = ({
    onSelection,
}) => {
    const state = useCalendarState();
    const { focusedDate, timeZone } = state;
    const label = useDateFieldLabel("month");
    const formatter = useDateFormatter({
        month: "long",
        calendar: focusedDate.calendar.identifier,
        timeZone,
    });

    // some calendars have a leap month, so this differs between years
    const count = focusedDate.calendar.getMonthsInYear(focusedDate);
    const months = Array.from({ length: count }, (_, i): MonthItem => {
        const date = focusedDate.set({ month: i + 1 });
        return {
            id: i + 1,
            formatted: formatter.format(date.toDate(timeZone)),
        };
    });

    return (
        <CalendarMenu
            label={label}
            items={months}
            selectedId={focusedDate.month}
            isItemDisabled={(month) =>
                isMonthInvalid(focusedDate.set({ month }), state)
            }
            onSelect={(month) => {
                state.setFocusedDate(focusedDate.set({ month }));
                onSelection();
            }}
        />
    );
};
