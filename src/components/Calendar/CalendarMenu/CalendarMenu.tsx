import { Check } from "lucide-react";
import {
    ListBox,
    ListLayout,
    SelectionIndicator,
    Virtualizer,
} from "react-aria-components";
import { Icon } from "@/components/Icon";
import { CalendarMenuItem } from "../CalendarMenuItem";
import type { MonthItem, YearItem } from "../core";

/**
 * Props for the {@link CalendarMenu} component.
 */
export interface CalendarMenuProps {
    /** Accessible label of the list. */
    label: string;
    /** The months or years to choose from. */
    items: Array<MonthItem | YearItem>;
    /** The id of the item that is shown in the calendar. */
    selectedId: number;
    /** Called with the id of the chosen item, also when it was selected already. */
    onSelect: (id: number) => void;
    /** Whether an item can't be chosen. */
    isItemDisabled?: (id: number) => boolean;
}

/**
 * A virtualized list to pick a month or a year in the calendar, with a checkmark on the
 * one that is shown.
 */
export const CalendarMenu: React.FC<CalendarMenuProps> = ({
    label,
    items,
    selectedId,
    onSelect,
    isItemDisabled,
}) => {
    return (
        <Virtualizer layout={ListLayout}>
            <ListBox
                aria-label={label}
                autoFocus
                data-menu
                items={items}
                selectionMode="single"
                // so that Escape closes the list instead of clearing the selection
                disallowEmptySelection
                selectedKeys={[selectedId]}
            >
                {(item) => (
                    <CalendarMenuItem
                        onPress={() => onSelect(item.id)}
                        isDisabled={isItemDisabled?.(item.id)}
                        textValue={item.formatted}
                    >
                        <SelectionIndicator>
                            <Icon icon={Check} size={24} data-selected-icon />
                        </SelectionIndicator>

                        {item.formatted}
                    </CalendarMenuItem>
                )}
            </ListBox>
        </Virtualizer>
    );
};
