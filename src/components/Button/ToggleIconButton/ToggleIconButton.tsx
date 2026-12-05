import { clsx } from "clsx";
import {
    ToggleButton as AriaToggleButton,
    composeRenderProps,
} from "react-aria-components";
import { BadgeAnchor } from "@/components/Badge";
import { Icon } from "@/components/Icon";
import { Splash } from "@/components/Splash/Splash";
import { useSplash } from "@/components/Splash/useSplash";
import { TapTarget } from "@/utils/tapTarget";
import {
    ButtonCore,
    ButtonReset,
    ButtonSizeBase,
    buttonColorBase,
    buttonColorConfig,
    buttonSizeConfig,
    IconButtonIconSizeMapping,
    IconButtonSplash,
    newButtonBaseDataAttrs,
    useButtonConfig,
    withTooltip,
} from "../core";
import type { ToggleIconButtonProps } from "./types";

/**
 * A compact, icon-only toggle button implementing Material Design 3 Toggle Icon Buttons.
 *
 * Allows users to toggle between two states using a single icon button (e.g. mute/unmute, bookmark/unbookmark).
 * Switches between `icon` and `selectedIcon` based on the current selection state.
 *
 * Built on top of React Aria's `ToggleButton`. Always provide an accessible `aria-label`
 * or `aria-labelledby` attribute for screen reader accessibility.
 *
 * @example
 * ```tsx
 * import { Badge, ToggleIconButton } from "@adgytec/web-ui-components";
 * import { Bookmark, Volume2, VolumeX } from "lucide-react";
 *
 * <ToggleIconButton
 *     icon={Volume2}
 *     selectedIcon={VolumeX}
 *     isSelected={isMuted}
 *     onChange={setIsMuted}
 *     tooltip={isMuted ? "Unmute" : "Mute"}
 *     aria-label={isMuted ? "Unmute" : "Mute"}
 * />
 *
 * // With notification badge
 * <ToggleIconButton
 *     icon={Bookmark}
 *     badge={<Badge />}
 *     aria-label="Bookmarks"
 * />
 * ```
 */
export const ToggleIconButton: React.FC<ToggleIconButtonProps> = ({
    size,
    shape,
    color,
    width = "default",
    tooltip,
    selectedIcon,
    icon,
    onPress,
    badge,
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
        "data-toggle-button": true,
    };

    return withTooltip(
        <AriaToggleButton
            onPress={handlePress}
            {...props}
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
            {({
                isSelected,
                isDisabled,
                isFocusVisible,
                isFocused,
                isPressed,
                isHovered,
            }) => {
                const dataAttrs = {
                    ...iconButtonDataAttrs,
                    "data-hovered": isHovered || undefined,
                    "data-disabled": isDisabled || undefined,
                    "data-focused": isFocused || undefined,
                    "data-focus-visible": isFocusVisible || undefined,
                    "data-pressed": isPressed || undefined,
                    "data-selected": isSelected || undefined,
                    "data-visual-button": true,
                };

                let iconToRender = icon;
                if (isSelected && selectedIcon) iconToRender = selectedIcon;

                const iconSize = IconButtonIconSizeMapping[buttonSize];
                const renderedIcon = iconToRender && (
                    <Icon icon={iconToRender} size={iconSize} />
                );

                return (
                    <span
                        className={clsx(
                            ButtonCore,
                            buttonColorBase,
                            ButtonSizeBase
                        )}
                        {...dataAttrs}
                    >
                        {splashInfo && (
                            <span className={clsx(IconButtonSplash)}>
                                <Splash {...splashInfo} />
                            </span>
                        )}

                        {badge ? (
                            <BadgeAnchor badge={badge}>
                                {renderedIcon}
                            </BadgeAnchor>
                        ) : (
                            renderedIcon
                        )}
                    </span>
                );
            }}
        </AriaToggleButton>,
        tooltip
    );
};
