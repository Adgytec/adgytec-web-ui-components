import { clsx } from "clsx";
import {
    Button as AriaButton,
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
import type { ButtonProps } from "./types";

/**
 * A standard action button component implementing Material Design 3 guidelines.
 *
 * Supports filled, tonal, outlined, elevated, and text visual color schemes,
 * flexible sizing presets from extra-small to extra-large, leading or trailing icons,
 * loading spinner substitution when pending, ripple splash effects, and integrated tooltips.
 *
 * Built on top of React Aria's `Button` for accessible keyboard, screen reader,
 * and touch interaction.
 *
 * @example
 * ```tsx
 * <Button color="tonal" icon={Save} onPress={() => handleSave()}>
 *     Save
 * </Button>
 * ```
 */
export const Button: React.FC<ButtonProps> = ({
    size,
    shape,
    color,
    tooltip,
    icon,
    onPress,
    iconPlacement,
    pendingAriaLabel,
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

    return withTooltip(
        <AriaButton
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
            {...baseButtonDataAttrs}
            data-button
        >
            {composeRenderProps(props.children, (children, state) => (
                <ButtonVisual
                    state={state}
                    dataAttrs={baseButtonDataAttrs}
                    className={clsx(
                        ButtonSizeBase,
                        ButtonLabelTextMapping[buttonSize]
                    )}
                    splashInfo={splashInfo}
                    icon={icon}
                    pendingLabel={pendingAriaLabel}
                    iconSize={ButtonIconSizeMapping[buttonSize]}
                    iconPlacement={buttonIconPlacement}
                >
                    {children}
                </ButtonVisual>
            ))}
        </AriaButton>,
        tooltip
    );
};
