import clsx from "clsx";
import { Check, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Text } from "react-aria-components";
import { Icon } from "@/components/Icon";
import { typography } from "@/utils/typography";
import {
    MenuItemIconSize,
    MenuItemLeadingStyles,
    MenuItemTrailingStyles,
    menuItemLabelColor,
} from "../core";

/**
 * Props for the {@link MenuItemContent} component.
 */
export interface MenuItemContentProps {
    /** Whether the item is selected, which shows a checkmark instead of the leading icon. */
    isSelected: boolean;
    leadingIcon?: LucideIcon;
    label: string;
    supportingText?: string;
    trailingText?: ReactNode;
    trailingIcon?: LucideIcon;
    /** Id of the element with the trailing text, for the item to be described by. */
    trailingTextId?: string;
}

/**
 * The content of an item in a menu or in the list of a select: icons, the label and the
 * texts next to it. The label names the item, and the supporting text describes it.
 */
export const MenuItemContent: React.FC<MenuItemContentProps> = ({
    isSelected,
    leadingIcon,
    label,
    supportingText,
    trailingText,
    trailingIcon,
    trailingTextId,
}) => {
    const startIcon = isSelected ? Check : leadingIcon;

    return (
        <>
            <div className={clsx(MenuItemLeadingStyles)}>
                {startIcon && <Icon icon={startIcon} size={MenuItemIconSize} />}

                <div>
                    <Text
                        elementType="p"
                        slot="label"
                        className={clsx(
                            typography.labelLarge,
                            menuItemLabelColor
                        )}
                    >
                        {label}
                    </Text>

                    {supportingText && (
                        <Text
                            elementType="p"
                            slot="description"
                            className={clsx(typography.bodySmall)}
                        >
                            {supportingText}
                        </Text>
                    )}
                </div>
            </div>

            <div className={clsx(MenuItemTrailingStyles)}>
                {trailingText && <div id={trailingTextId}>{trailingText}</div>}

                {trailingIcon && (
                    <Icon icon={trailingIcon} size={MenuItemIconSize} />
                )}
            </div>
        </>
    );
};
