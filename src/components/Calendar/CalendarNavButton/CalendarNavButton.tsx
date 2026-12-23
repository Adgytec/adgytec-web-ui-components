import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import { useLocale } from "react-aria";
import { IconButton } from "@/components/Button";
import { useCalendarState } from "../core";

/**
 * Props for the {@link CalendarNavButton} component.
 */
export interface CalendarNavButtonProps {
    /** Which way the button goes in time. */
    direction: "previous" | "next";
    /** Accessible label of the button. */
    label: string;
    onPress: () => void;
    isDisabled: boolean;
}

/**
 * A button to go to the previous or next month or year.
 */
export const CalendarNavButton: React.FC<CalendarNavButtonProps> = ({
    direction,
    label,
    onPress,
    isDisabled,
}) => {
    const state = useCalendarState();
    const isRTL = useLocale().direction === "rtl";
    const ref = useRef<HTMLButtonElement>(null);

    // a button that gets disabled loses the focus, so move it to the dates
    useLayoutEffect(() => {
        const button = ref.current;
        if (!isDisabled || state.isDisabled || !button) return;

        if (button.ownerDocument.activeElement === button) {
            state.setFocused(true);
        }
    }, [isDisabled, state]);

    return (
        <IconButton
            ref={ref}
            slot={null}
            aria-label={label}
            icon={
                (direction === "previous") === isRTL
                    ? ChevronRight
                    : ChevronLeft
            }
            color="standard"
            size="extra-small"
            onPress={onPress}
            isDisabled={isDisabled}
        />
    );
};
