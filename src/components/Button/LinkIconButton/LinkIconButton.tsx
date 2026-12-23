import { clsx } from "clsx";
import { composeRenderProps, Link } from "react-aria-components";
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
import type { LinkIconButtonProps } from "./types";

/**
 * A link component styled as a compact Material Design 3 icon button.
 *
 * Used for icon-only navigation actions (such as external social links, repository links,
 * or compact icon navigation). Built on top of React Aria's `Link`.
 *
 * Always provide an accessible `aria-label` or `aria-labelledby` attribute for screen reader accessibility.
 *
 * @example
 * ```tsx
 * import { Badge, LinkIconButton } from "@adgytec/web-ui-components";
 * import { Github, MessageSquare } from "lucide-react";
 *
 * <LinkIconButton
 *     href="https://github.com"
 *     target="_blank"
 *     icon={Github}
 *     tooltip="GitHub Profile"
 *     aria-label="GitHub Profile"
 * />
 *
 * // With notification badge
 * <LinkIconButton
 *     href="/messages"
 *     icon={MessageSquare}
 *     badge={<Badge count={3} />}
 *     aria-label="Messages"
 * />
 * ```
 */
export const LinkIconButton: React.FC<LinkIconButtonProps> = ({
    size,
    shape,
    color,
    width = "default",
    tooltip,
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
    };

    return withTooltip(
        <Link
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
            data-link-button
        >
            {(state) => (
                <ButtonVisual
                    state={state}
                    dataAttrs={iconButtonDataAttrs}
                    className={ButtonSizeBase}
                    splashInfo={splashInfo}
                    icon={icon}
                    iconSize={IconButtonIconSizeMapping[buttonSize]}
                    isIconButton
                    badge={badge}
                />
            )}
        </Link>,
        tooltip
    );
};
