import { clsx } from "clsx";
import {
    Button as AriaButton,
    composeRenderProps,
} from "react-aria-components";
import { useSplash } from "@/components/Splash/useSplash";
import { TapTarget } from "@/utils/tapTarget";
import {
    ButtonReset,
    ButtonSizeBase,
    ButtonVisual,
    buttonColorConfig,
    buttonSizeConfig,
    IconButtonIconSizeMapping,
    newButtonBaseDataAttrs,
    useButtonConfig,
    withTooltip,
} from "../core";
import type { IconButtonProps } from "./types";

/**
 * A compact, icon-only button implementing Material Design 3 Icon Buttons.
 *
 * Designed for space-constrained UI elements, actions, toolbars, and controls that can
 * be clearly represented by an icon alone. Automatically swaps the icon with a `Loader`
 * spinner when `isPending` is active (during which any `badge` is hidden).
 *
 * Extends React Aria's `Button`. Always provide an accessible `aria-label` or `aria-labelledby`
 * attribute for screen reader accessibility.
 *
 * @example
 * ```tsx
 * import { Badge, IconButton } from "@adgytec/web-ui-components";
 * import { Bell, Settings } from "lucide-react";
 *
 * <IconButton
 *     icon={Settings}
 *     color="tonal"
 *     tooltip="Settings"
 *     aria-label="Settings"
 *     onPress={() => openSettings()}
 * />
 *
 * // With notification badge
 * <IconButton
 *     icon={Bell}
 *     badge={<Badge count={4} />}
 *     aria-label="Notifications"
 * />
 * ```
 */
export const IconButton: React.FC<IconButtonProps> = ({
    size,
    shape,
    color,
    width = "default",
    tooltip,
    icon,
    onPress,
    badge,
    pendingAriaLabel,
    ...props
}) => {
    const { buttonColor, buttonShape, buttonSize } = useButtonConfig({
        size,
        shape,
        color,
        defaultColor: "standard",
    });

    const { splashInfo, handlePress } = useSplash(onPress);

    const baseButtonDataAttrs = newButtonBaseDataAttrs({
        shape: buttonShape,
        size: buttonSize,
        color: buttonColor,
    });

    const iconButtonDataAttrs = {
        ...baseButtonDataAttrs,
        "data-width": width,
        "data-icon-button": true,
    };

    return withTooltip(
        <AriaButton
            onPress={handlePress}
            {...props}
            aria-label={props["aria-label"] ?? tooltip}
            className={composeRenderProps(props.className, (className) =>
                clsx(
                    ButtonReset,
                    TapTarget,
                    buttonSizeConfig(buttonSize),
                    buttonColorConfig(buttonColor),
                    className
                )
            )}
            {...iconButtonDataAttrs}
            data-button
        >
            {(state) => (
                <ButtonVisual
                    state={state}
                    dataAttrs={iconButtonDataAttrs}
                    className={ButtonSizeBase}
                    splashInfo={splashInfo}
                    icon={icon}
                    pendingLabel={pendingAriaLabel}
                    iconSize={IconButtonIconSizeMapping[buttonSize]}
                    isIconButton
                    badge={badge}
                />
            )}
        </AriaButton>,
        tooltip
    );
};
