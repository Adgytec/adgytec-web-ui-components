import { clsx } from "clsx";
import { ChevronDown } from "lucide-react";
import {
    Button as AriaButton,
    composeRenderProps,
} from "react-aria-components";
import { useSplash } from "@/components/Splash/useSplash";
import { TapTarget } from "@/utils/tapTarget";
import {
    ButtonReset,
    ButtonVisual,
    buttonColorConfig,
    withTooltip,
} from "../../core";
import {
    SplitButtonTriggerBase,
    SplitButtonTriggerIconSize,
    SplitButtonVariantBase,
} from "../core";
import { useSplitButtonContext } from "../SplitButtonContext";
import styles from "./splitButtonTrigger.module.css";
import type { SplitButtonTriggerProps } from "./types";

/**
 * The dropdown menu trigger button within a {@link SplitButton}.
 *
 * Renders a chevron icon indicating that more actions are available in an adjacent menu.
 * Inherits visual styling (size and color) and states (disabled, pending) from the parent `SplitButtonContext`.
 * Typically wrapped inside a `MenuTrigger` component alongside a `MenuPopover`.
 *
 * @example
 * ```tsx
 * <MenuTrigger>
 *     <SplitButtonTrigger aria-label="More options" />
 *     <MenuPopover>
 *         <Menu>
 *             <MenuItem label="Export" />
 *         </Menu>
 *     </MenuPopover>
 * </MenuTrigger>
 * ```
 */
export const SplitButtonTrigger: React.FC<SplitButtonTriggerProps> = ({
    tooltip,
    onPress,
    isDisabled,
    isPending,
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
            aria-label={props["aria-label"] ?? tooltip ?? "More options"}
            className={composeRenderProps(props.className, (className) =>
                clsx(
                    ButtonReset,
                    TapTarget,
                    SplitButtonTriggerBase,
                    buttonColorConfig(splitButtonState.color),
                    className
                )
            )}
            data-button
            data-split-button-trigger
        >
            {(state) => (
                <ButtonVisual
                    // the chevron stays, as the primary button shows the loader
                    state={{ ...state, isPending: false }}
                    dataAttrs={{ "data-pending": state.isPending || undefined }}
                    className={clsx(styles["trigger"], SplitButtonVariantBase)}
                    splashInfo={splashInfo}
                    icon={ChevronDown}
                    iconSize={SplitButtonTriggerIconSize[splitButtonState.size]}
                />
            )}
        </AriaButton>,
        tooltip
    );
};
