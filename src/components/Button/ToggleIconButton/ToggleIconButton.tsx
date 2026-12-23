import { clsx } from "clsx";
import {
    ToggleButton as AriaToggleButton,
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
                    selectedIcon={selectedIcon}
                    iconSize={IconButtonIconSizeMapping[buttonSize]}
                    isIconButton
                    badge={badge}
                />
            )}
        </AriaToggleButton>,
        tooltip
    );
};
