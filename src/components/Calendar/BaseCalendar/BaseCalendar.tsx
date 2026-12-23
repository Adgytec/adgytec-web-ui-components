import clsx from "clsx";
import { ChevronDown } from "lucide-react";
import { type ReactNode, type Ref, useRef, useState } from "react";
import { useDateFormatter, useKeyboard } from "react-aria";
import { ButtonContext, type DateValue } from "react-aria-components";
import { Transition } from "react-transition-group";
import { Button } from "@/components/Button";
import { Icon } from "@/components/Icon";
import { CalendarGrid } from "../CalendarGrid";
import { CalendarMonthMenu } from "../CalendarMonthMenu";
import { CalendarNavButton } from "../CalendarNavButton";
import { CalendarYearMenu } from "../CalendarYearMenu";
import {
    type CalendarLabels,
    isRangeCalendarState,
    useCalendarState,
    type WeekdayStyle,
} from "../core";
import { isYearInvalid } from "../core/dates";
import { useDateFieldLabel } from "../core/useDateFieldLabel";
import styles from "./baseCalendar.module.css";

/**
 * What the calendar shows.
 *
 * - `"calendar"`: The dates of a month.
 * - `"month"`: The list of months.
 * - `"year"`: The list of years.
 */
type View = "calendar" | "month" | "year";

/**
 * Props for the {@link BaseCalendar} component.
 */
export interface BaseCalendarProps extends CalendarLabels {
    /** Whether the calendar is operating in range selection mode. */
    isRangeCalendar?: boolean;

    /** Formatting style for weekday column headers. */
    weekdayStyle?: WeekdayStyle;
}

interface MenuButtonProps {
    /** What the button chooses, such as "month". */
    label: string;
    /** The month or year that is shown. */
    value: string;
    isOpen: boolean;
    isDisabled: boolean;
    onPress: () => void;
    ref: Ref<HTMLButtonElement>;
}

/** The button that opens and closes the list of months or years. */
const MenuButton: React.FC<MenuButtonProps> = ({
    label,
    value,
    isOpen,
    ...props
}) => (
    // the button looks pressed while its list is open, which only the context can set
    <ButtonContext value={{ isPressed: isOpen }}>
        <Button
            {...props}
            aria-label={`${label}, ${value}`}
            aria-expanded={isOpen}
            color="text"
            shape="square"
            size="extra-small"
            className={clsx(styles["selection"])}
        >
            {value}
            <Icon icon={ChevronDown} size={18} />
        </Button>
    </ButtonContext>
);

/** Fades its content in when it is shown, and out when it is not. */
const ViewTransition: React.FC<{ isShown: boolean; children: ReactNode }> = ({
    isShown,
    children,
}) => {
    const ref = useRef<HTMLDivElement>(null);

    return (
        <Transition
            nodeRef={ref}
            timeout={{ enter: 0, exit: 150 }}
            mountOnEnter
            unmountOnExit
            in={isShown}
        >
            {(state) => (
                <div
                    ref={ref}
                    className={clsx(styles["menu"])}
                    data-state={state}
                >
                    {children}
                </div>
            )}
        </Transition>
    );
};

/**
 * What {@link Calendar} and {@link RangeCalendar} share: the header with its navigation,
 * and the dates of a month, which make way for a list to choose a month or a year.
 */
export const BaseCalendar: React.FC<BaseCalendarProps> = ({
    isRangeCalendar,
    weekdayStyle,
    previousMonthAriaLabel = "Previous month",
    nextMonthAriaLabel = "Next month",
    previousYearAriaLabel = "Previous year",
    nextYearAriaLabel = "Next year",
}) => {
    const [view, setView] = useState<View>("calendar");

    const monthButtonRef = useRef<HTMLButtonElement>(null);
    const yearButtonRef = useRef<HTMLButtonElement>(null);

    // The start of a range that is being selected. It is taken from the state while a
    // list is open, as moving to another month would extend the range.
    const anchorDate = useRef<DateValue | null>(null);

    const calendarState = useCalendarState();
    const { focusedDate, timeZone, isDisabled } = calendarState;
    const calendar = focusedDate.calendar.identifier;

    const monthLabel = useDateFieldLabel("month");
    const yearLabel = useDateFieldLabel("year");
    const monthFormatter = useDateFormatter({
        month: "short",
        calendar,
        timeZone,
    });
    const yearFormatter = useDateFormatter({
        year: "numeric",
        calendar,
        timeZone,
    });
    const shownDate = focusedDate.toDate(timeZone);

    const openMenu = (menu: "month" | "year") => {
        if (isRangeCalendarState(calendarState)) {
            anchorDate.current = calendarState.anchorDate;
            calendarState.setAnchorDate(null);
        }
        setView(menu);
    };

    const closeMenu = () => {
        if (isRangeCalendarState(calendarState)) {
            calendarState.setAnchorDate(
                anchorDate.current as typeof calendarState.anchorDate
            );
            anchorDate.current = null;
        }
        setView("calendar");
    };

    const toggleMenu = (menu: "month" | "year") =>
        view === menu ? closeMenu() : openMenu(menu);

    const onMenuSelection = () => {
        closeMenu();
        // the list goes away with the focus in it
        calendarState.setFocused(true);
    };

    const { keyboardProps } = useKeyboard({
        onKeyDown: (e) => {
            if (e.key !== "Escape" || view === "calendar") {
                e.continuePropagation();
                return;
            }

            (view === "month"
                ? monthButtonRef
                : yearButtonRef
            ).current?.focus();
            closeMenu();
        },
    });

    const cannotNavigate = isDisabled || view !== "calendar";
    const previousYear = focusedDate.subtract({ years: 1 });
    const nextYear = focusedDate.add({ years: 1 });

    return (
        <>
            <div className={clsx(styles["header"])}>
                <div className={clsx(styles["options"])}>
                    <CalendarNavButton
                        direction="previous"
                        label={previousMonthAriaLabel}
                        onPress={() => calendarState.focusPreviousPage()}
                        isDisabled={
                            cannotNavigate ||
                            calendarState.isPreviousVisibleRangeInvalid()
                        }
                    />

                    <MenuButton
                        ref={monthButtonRef}
                        label={monthLabel}
                        value={monthFormatter.format(shownDate)}
                        isOpen={view === "month"}
                        isDisabled={isDisabled || view === "year"}
                        onPress={() => toggleMenu("month")}
                    />

                    <CalendarNavButton
                        direction="next"
                        label={nextMonthAriaLabel}
                        onPress={() => calendarState.focusNextPage()}
                        isDisabled={
                            cannotNavigate ||
                            calendarState.isNextVisibleRangeInvalid()
                        }
                    />
                </div>

                <div className={clsx(styles["options"])}>
                    <CalendarNavButton
                        direction="previous"
                        label={previousYearAriaLabel}
                        onPress={() =>
                            calendarState.setFocusedDate(previousYear)
                        }
                        isDisabled={
                            cannotNavigate ||
                            isYearInvalid(previousYear, calendarState)
                        }
                    />

                    <MenuButton
                        ref={yearButtonRef}
                        label={yearLabel}
                        value={yearFormatter.format(shownDate)}
                        isOpen={view === "year"}
                        isDisabled={isDisabled || view === "month"}
                        onPress={() => toggleMenu("year")}
                    />

                    <CalendarNavButton
                        direction="next"
                        label={nextYearAriaLabel}
                        onPress={() => calendarState.setFocusedDate(nextYear)}
                        isDisabled={
                            cannotNavigate ||
                            isYearInvalid(nextYear, calendarState)
                        }
                    />
                </div>
            </div>

            <div className={clsx(styles["view"])} {...keyboardProps}>
                <ViewTransition isShown={view === "calendar"}>
                    <CalendarGrid
                        weekdayStyle={weekdayStyle}
                        isRangeCalendar={isRangeCalendar}
                    />
                </ViewTransition>

                <ViewTransition isShown={view === "month"}>
                    <CalendarMonthMenu onSelection={onMenuSelection} />
                </ViewTransition>

                <ViewTransition isShown={view === "year"}>
                    <CalendarYearMenu onSelection={onMenuSelection} />
                </ViewTransition>
            </div>
        </>
    );
};
