import { clsx } from "clsx";
import { composeRenderProps, Link } from "react-aria-components";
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
import type { LinkButtonProps } from "./types";

/**
 * A link component styled to look and behave like a Material Design 3 button.
 *
 * Used for navigation actions that should visually appear as standard buttons.
 * Renders an accessible anchor element underneath via React Aria's `Link`,
 * supporting native link behaviors (`href`, `target`, `rel`), keyboard activation,
 * ripple splash animations, icons, and tooltips.
 *
 * @example
 * ```tsx
 * <LinkButton href="https://example.com" target="_blank" icon={ExternalLink} iconPlacement="end">
 *     Visit Website
 * </LinkButton>
 * ```
 */
export const LinkButton: React.FC<LinkButtonProps> = ({
    size,
    shape,
    color,
    tooltip,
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

    return withTooltip(
        <Link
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
            data-link-button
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
                    iconSize={ButtonIconSizeMapping[buttonSize]}
                    iconPlacement={buttonIconPlacement}
                >
                    {children}
                </ButtonVisual>
            ))}
        </Link>,
        tooltip
    );
};
