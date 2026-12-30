import clsx from "clsx";
import { type ReactNode, type RefObject, useState } from "react";
import { Tooltip, TooltipTrigger } from "@/components/Tooltip";
import type { Variant } from "../../core";
import {
    NavigationItemCollapsedStyles,
    navigationItemLabelTypography,
} from "./navigationItem";

/** An expanded item. Its tooltip only shows when the label is cut off. */
const ExpandedNavItem: React.FC<{
    label: ReactNode;
    labelRef: RefObject<HTMLElement | null>;
    children: ReactNode;
}> = ({ label, labelRef, children }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <TooltipTrigger
            isOpen={isOpen}
            onOpenChange={(open) => {
                const element = labelRef.current;
                setIsOpen(
                    open &&
                        !!element &&
                        element.scrollWidth > element.clientWidth
                );
            }}
        >
            {children}

            <Tooltip>{label}</Tooltip>
        </TooltipTrigger>
    );
};

/**
 * Helper to render a navigation item according to the active navigation variant.
 *
 * In `"expanded"` variant, returns the interactive node with standard inline layout, and a tooltip with the label when it is cut off.
 * In `"collapsed"` variant, wraps the interactive node inside a [`TooltipTrigger`](src/components/Tooltip/TooltipTrigger/TooltipTrigger.tsx)
 * with a [`Tooltip`](src/components/Tooltip/Tooltip/Tooltip.tsx) displaying the item's label on hover/focus, and appends a compact text label beneath the icon.
 *
 * @param node - The interactive item element (e.g. `Link` or `Button`).
 * @param label - The label content used for the tooltip and collapsed label.
 * @param variant - The navigation display variant (`"expanded"` or `"collapsed"`).
 * @param labelId - Id of the compact label, which names the collapsed item.
 * @param labelRef - The label inside the expanded item.
 * @returns The rendered React node formatted for the active variant.
 */
export const renderNavItem = (
    node: ReactNode,
    label: ReactNode,
    variant: Variant,
    labelId: string,
    labelRef: RefObject<HTMLElement | null>
) => {
    if (variant === "expanded") {
        return (
            <ExpandedNavItem label={label} labelRef={labelRef}>
                {node}
            </ExpandedNavItem>
        );
    }

    return (
        <span
            className={clsx(
                NavigationItemCollapsedStyles,
                navigationItemLabelTypography(variant)
            )}
        >
            <TooltipTrigger>
                {node}

                <Tooltip>{label}</Tooltip>
            </TooltipTrigger>

            {/* names the item, so it is not read on its own */}
            <span data-label id={labelId} aria-hidden>
                {label}
            </span>
        </span>
    );
};
