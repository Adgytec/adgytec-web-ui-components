import styles from "./calendar.module.css";

/**
 * Base CSS module class name providing layout and styling tokens for calendar containers.
 */
export const CalendarBaseStyles = styles["calendar"];

/**
 * Format style for weekday headers in the calendar grid.
 *
 * - `"narrow"`: Typically a single character (e.g. "S", "M", "T").
 * - `"short"`: Abbreviated day name (e.g. "Sun", "Mon", "Tue").
 */
export type WeekdayStyle = "narrow" | "short";

/**
 * The labels of the navigation buttons, for screen readers.
 */
export interface CalendarLabels {
    /**
     * Accessible label for the previous month button.
     *
     * @default "Previous month"
     */
    previousMonthAriaLabel?: string;

    /**
     * Accessible label for the next month button.
     *
     * @default "Next month"
     */
    nextMonthAriaLabel?: string;

    /**
     * Accessible label for the previous year button.
     *
     * @default "Previous year"
     */
    previousYearAriaLabel?: string;

    /**
     * Accessible label for the next year button.
     *
     * @default "Next year"
     */
    nextYearAriaLabel?: string;
}

/**
 * Represents a selectable month item within the month picker menu.
 */
export interface MonthItem {
    /** 1-based month index (1 for January through 12 for December). */
    id: number;
    /** Formatted localized month label (e.g. "January" or "Jan"). */
    formatted: string;
}

/**
 * Represents a selectable year item within the year picker menu.
 */
export interface YearItem {
    /** Position of the year in the list. */
    id: number;
    /** Formatted localized year string (e.g. "2026"). */
    formatted: string;
}
