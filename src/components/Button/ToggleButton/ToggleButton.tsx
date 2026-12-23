import { clsx } from "clsx";
import {
    ToggleButton as AriaToggleButton,
    composeRenderProps,
} from "react-aria-components";
import { useSplash } from "@/components/Splash/useSplash";
import { TapTarget } from "@/utils/tapTarget";
import {
    ButtonIconSizeMapping,
    ButtonLabelTextMapping,
    ButtonReset,
    ButtonSizeBase,
    ButtonVisual,
    buttonColorConfig,
    buttonSizeConfig,
    newButtonBaseDataAttrs,
    useButtonConfig,
    withTooltip,
} from "../core";
import type { ToggleButtonProps } from "./types";

/**
 * A two-state toggle button implementing Material Design 3 Toggle Button guidelines.
 *
 * Allows users to toggle between active/selected and inactive/unselected states.
 * Supports swapping between `icon` and `selectedIcon` based on current selection state,
 * flexible sizing, shapes, and Material 3 toggle button color variants.
 *
 * Built on top of React Aria's `ToggleButton`.
 *
 * @example
 * ```tsx
 * <ToggleButton
 *     icon={Bookmark}
 *     selectedIcon={BookmarkCheck}
 *     isSelected={isBookmarked}
 *     onChange={setIsBookmarked}
 * >
 *     Bookmark
 * </ToggleButton>
 * ```
 */
export const ToggleButton: React.FC<ToggleButtonProps> = ({
    size,
    shape,
    color,
    tooltip,
    selectedIcon,
    icon,
    onPress,
    iconPlacement,
    ...props
}) => {
    const { buttonColor, buttonShape, buttonSize, buttonIconPlacement } =
        useButtonConfig({
            size,
            shape,
            color,
            iconPlacement,
        });

    const { splashInfo, handlePress } = useSplash(onPress);

    const baseButtonDataAttrs = newButtonBaseDataAttrs({
        shape: buttonShape,
        size: buttonSize,
        color: buttonColor,
    });

    const toggleButtonDataAttrs = {
        ...baseButtonDataAttrs,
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
            {...toggleButtonDataAttrs}
            data-button
        >
            {composeRenderProps(props.children, (children, state) => (
                <ButtonVisual
                    state={state}
                    dataAttrs={toggleButtonDataAttrs}
                    className={clsx(
                        ButtonSizeBase,
                        ButtonLabelTextMapping[buttonSize]
                    )}
                    splashInfo={splashInfo}
                    icon={icon}
                    selectedIcon={selectedIcon}
                    iconSize={ButtonIconSizeMapping[buttonSize]}
                    iconPlacement={buttonIconPlacement}
                >
                    {children}
                </ButtonVisual>
            ))}
        </AriaToggleButton>,
        tooltip
    );
};
