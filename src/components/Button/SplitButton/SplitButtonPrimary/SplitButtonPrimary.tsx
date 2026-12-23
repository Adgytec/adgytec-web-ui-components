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
    ButtonVisual,
    buttonColorConfig,
    withTooltip,
} from "../../core";
import { SplitButtonPrimaryBase, SplitButtonVariantBase } from "../core";
import { useSplitButtonContext } from "../SplitButtonContext";
import type { SplitButtonPrimaryProps } from "./types";

/**
 * The primary action button within a {@link SplitButton}.
 *
 * Inherits visual styling (size and color) and states (disabled, pending)
 * from the parent `SplitButtonContext`.
 * Extends React Aria's `Button` and supports ripple splash animations, icons,
 * loading spinner substitution when pending, and tooltips.
 *
 * @example
 * ```tsx
 * <SplitButtonPrimary icon={Save} onPress={() => handleSave()}>
 *     Save
 * </SplitButtonPrimary>
 * ```
 */
export const SplitButtonPrimary: React.FC<SplitButtonPrimaryProps> = ({
    tooltip,
    icon,
    onPress,
    isDisabled,
    isPending,
    iconPlacement = "start",
    pendingAriaLabel,
    ...props
}) => {
    const splitButtonState = useSplitButtonContext();

    const { splashInfo, handlePress } = useSplash(onPress);
    const pending = isPending || splitButtonState.isPending;
    const disabled = isDisabled || splitButtonState.isDisabled;

    return withTooltip(
        <AriaButton
            onPress={handlePress}
            isDisabled={disabled}
            isPending={pending}
            {...props}
            className={composeRenderProps(props.className, (className) =>
                clsx(
                    ButtonReset,
                    TapTarget,
                    SplitButtonPrimaryBase,
                    buttonColorConfig(splitButtonState.color),
                    className
                )
            )}
            data-button
            data-split-button-primary
        >
            {composeRenderProps(props.children, (children, state) => (
                <ButtonVisual
                    state={state}
                    className={clsx(
                        SplitButtonVariantBase,
                        ButtonLabelTextMapping[splitButtonState.size]
                    )}
                    splashInfo={splashInfo}
                    icon={icon}
                    pendingLabel={pendingAriaLabel}
                    iconSize={ButtonIconSizeMapping[splitButtonState.size]}
                    iconPlacement={iconPlacement}
                >
                    {children}
                </ButtonVisual>
            ))}
        </AriaButton>,
        tooltip
    );
};
