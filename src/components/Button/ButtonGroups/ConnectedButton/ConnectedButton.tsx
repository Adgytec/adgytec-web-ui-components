import clsx from "clsx";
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
    ButtonVisual,
    buttonColorConfig,
    withTooltip,
} from "../../core";
import { useConnectedButtonGroupContext } from "../../core/context";
import styles from "./connectedButton.module.css";
import type { ConnectedButtonProps } from "./types";

/**
 * An individual toggle button designed for use inside a {@link ConnectedButtonGroup}.
 *
 * Inherits size, shape, and color styling from the parent `ConnectedButtonGroupContext`,
 * rendering border lines and corner radii coordinated with its neighboring buttons in the segment.
 *
 * Built on top of React Aria's `ToggleButton`.
 *
 * @example
 * ```tsx
 * <ConnectedButton id="bold" icon={Bold} aria-label="Bold text" />
 * ```
 */
export const ConnectedButton: React.FC<ConnectedButtonProps> = ({
    icon,
    selectedIcon,
    onPress,
    iconPlacement,
    tooltip,
    ...props
}) => {
    const {
        shape,
        size,
        color,
        iconPlacement: groupIconPlacement,
    } = useConnectedButtonGroupContext();

    const buttonIconPlacement = iconPlacement ?? groupIconPlacement ?? "start";

    const { splashInfo, handlePress } = useSplash(onPress);
    return withTooltip(
        <AriaToggleButton
            onPress={handlePress}
            {...props}
            className={composeRenderProps(props.className, (className) =>
                clsx(
                    ButtonReset,
                    TapTarget,
                    buttonColorConfig(color),
                    className
                )
            )}
            data-connected-button={true}
            data-button
        >
            {composeRenderProps(props.children, (children, state) => (
                <ButtonVisual
                    state={state}
                    dataAttrs={{
                        "data-toggle-button": true,
                        "data-shape": shape,
                    }}
                    className={clsx(
                        ButtonLabelTextMapping[size],
                        styles["button"]
                    )}
                    splashInfo={splashInfo}
                    icon={icon}
                    selectedIcon={selectedIcon}
                    iconSize={ButtonIconSizeMapping[size]}
                    iconPlacement={buttonIconPlacement}
                >
                    {children}
                </ButtonVisual>
            ))}
        </AriaToggleButton>,
        tooltip
    );
};
