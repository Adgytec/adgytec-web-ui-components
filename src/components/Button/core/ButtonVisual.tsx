import clsx from "clsx";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { ProgressBar } from "react-aria-components";
import { BadgeAnchor } from "@/components/Badge";
import { Icon } from "@/components/Icon";
import { Loader } from "@/components/Loader";
import { Splash, type SplashState } from "@/components/Splash";
import {
    ButtonCore,
    type ButtonIconPlacement,
    DEFAULT_PENDING_LABEL,
    IconButtonSplash,
    PendingStyles,
} from "./button";
import { buttonColorBase } from "./color";

/** The state of a button, as React Aria passes it to the content of one. */
export interface ButtonVisualState {
    isHovered: boolean;
    isPressed: boolean;
    isFocused: boolean;
    isFocusVisible: boolean;
    isDisabled: boolean;
    isPending?: boolean;
    isSelected?: boolean;
}

/**
 * Props for the {@link ButtonVisual} component.
 */
export interface ButtonVisualProps {
    state: ButtonVisualState;
    /** Classes for the size and typography. */
    className?: string;
    /** Attributes that the styles of the button depend on. */
    dataAttrs?: Record<string, string | boolean | undefined>;
    /** The ripple of the last press. */
    splashInfo: SplashState | null;
    icon?: LucideIcon;
    /** Icon to show instead while the button is selected. */
    selectedIcon?: LucideIcon;
    iconSize: number;
    /** @default "start" */
    iconPlacement?: ButtonIconPlacement;
    /** Whether the button has only an icon. */
    isIconButton?: boolean;
    /** Badge anchored over the icon of an icon button. */
    badge?: ReactNode;
    /** What screen readers say while the button is pending. */
    pendingLabel?: string;
    children?: ReactNode;
}

/**
 * The visible part of a button, in the larger area that can be pressed: the ripple, the
 * icon or loader, and the label.
 */
export const ButtonVisual: React.FC<ButtonVisualProps> = ({
    state,
    className,
    dataAttrs,
    splashInfo,
    icon,
    selectedIcon,
    iconSize,
    iconPlacement = "start",
    isIconButton = false,
    badge,
    pendingLabel = DEFAULT_PENDING_LABEL,
    children,
}) => {
    const shownIcon = (state.isSelected && selectedIcon) || icon;

    const iconComp = state.isPending ? (
        // React Aria adds its label to the name of the button, and announces it
        <ProgressBar
            isIndeterminate
            aria-label={pendingLabel}
            className={clsx(PendingStyles)}
        >
            <Loader size={iconSize} />
        </ProgressBar>
    ) : (
        shownIcon && <Icon icon={shownIcon} size={iconSize} />
    );

    const splash = splashInfo && <Splash {...splashInfo} />;

    return (
        <span
            className={clsx(ButtonCore, buttonColorBase, className)}
            {...dataAttrs}
            data-hovered={state.isHovered || undefined}
            data-disabled={state.isDisabled || undefined}
            data-focused={state.isFocused || undefined}
            data-focus-visible={state.isFocusVisible || undefined}
            data-pressed={state.isPressed || undefined}
            data-selected={state.isSelected || undefined}
            data-visual-button
        >
            {isIconButton ? (
                <>
                    {splash && (
                        <span className={clsx(IconButtonSplash)}>{splash}</span>
                    )}

                    {badge && !state.isPending ? (
                        <BadgeAnchor badge={badge}>{iconComp}</BadgeAnchor>
                    ) : (
                        iconComp
                    )}
                </>
            ) : (
                <>
                    {splash}
                    {iconPlacement === "start" && iconComp}
                    {children}
                    {iconPlacement === "end" && iconComp}
                </>
            )}
        </span>
    );
};
