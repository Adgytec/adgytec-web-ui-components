import clsx from "clsx";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useId, useLocale } from "react-aria";
import {
    MenuItem as AriaMenuItem,
    composeRenderProps,
} from "react-aria-components";
import { Splash } from "@/components/Splash/Splash";
import { useSplash } from "@/components/Splash/useSplash";
import { MenuItemStyles, menuItemBaseColor } from "../core";
import { MenuItemContent } from "../MenuItemContent";
import type { MenuItemProps } from "./types";

/**
 * Material Design 3 interactive menu item component.
 *
 * Supports leading icons, selection checkmarks, multi-line supporting descriptions,
 * trailing shortcuts ([`MenuShortcut`](src/components/Menu/MenuShortcut/MenuShortcut.tsx)),
 * trailing metadata ([`MenuTrailingText`](src/components/Menu/MenuTrailingText/MenuTrailingText.tsx)),
 * submenu disclosure chevrons, and touch ripple splash animations.
 *
 * @example
 * ```tsx
 * import { MenuItem, MenuShortcut } from "@adgytec/web-ui-components";
 * import { Copy } from "lucide-react";
 *
 * <MenuItem
 *     id="copy"
 *     label="Copy"
 *     leadingIcon={Copy}
 *     trailingText={<MenuShortcut>⌘C</MenuShortcut>}
 *     onAction={() => handleCopy()}
 * />
 * ```
 */
export const MenuItem: React.FC<MenuItemProps> = ({
    leadingIcon,
    label,
    supportingText,
    trailingText,
    trailingIcon,
    onPress,
    textValue = label,
    ...props
}) => {
    const { splashInfo, handlePress } = useSplash(onPress);
    const submenuIcon =
        useLocale().direction === "rtl" ? ChevronLeft : ChevronRight;
    const trailingTextId = useId();

    return (
        <AriaMenuItem
            {...props}
            className={composeRenderProps(props.className, (className) =>
                clsx(menuItemBaseColor, MenuItemStyles, className)
            )}
            textValue={textValue}
            aria-describedby={trailingText ? trailingTextId : undefined}
            onPress={handlePress}
            data-multi-line={supportingText ? true : undefined}
        >
            {({ hasSubmenu, isSelected }) => (
                <>
                    {splashInfo && <Splash {...splashInfo} />}

                    <MenuItemContent
                        isSelected={isSelected}
                        leadingIcon={leadingIcon}
                        label={label}
                        supportingText={supportingText}
                        trailingText={trailingText}
                        trailingTextId={trailingTextId}
                        trailingIcon={hasSubmenu ? submenuIcon : trailingIcon}
                    />
                </>
            )}
        </AriaMenuItem>
    );
};
