import clsx from "clsx";
import { useRef } from "react";
import { useId } from "react-aria";
import { composeRenderProps, Link } from "react-aria-components";
import { BadgeAnchor } from "@/components/Badge";
import { useNavigationContext } from "../../Navigation/navContext";
import {
    NavigationItemStyles,
    navigationItemLabelTypography,
    renderNavItem,
} from "../core";
import { NavigationItemIconRenderer } from "../NavigationItemIconRenderer";
import type { NavigationLinkProps } from "./types";

/**
 * Anchor-based navigation item component.
 *
 * Renders an accessible navigation link that evaluates active URL state matching (using `href`),
 * automatically toggles between resting and active icons, and applies Material Design 3
 * active state pill backgrounds. Automatically adapts between `"expanded"` inline layout (with optional trailing badge)
 * and `"collapsed"` rail layout with tooltips and badge anchored over the icon.
 *
 * @example
 * ```tsx
 * import { NavigationLink } from "@adgytec/web-ui-components";
 * import { Home } from "lucide-react";
 *
 * <NavigationLink href="/dashboard" label="Dashboard" icon={Home} />
 * ```
 */
export const NavigationLink: React.FC<NavigationLinkProps> = ({
    icon,
    activeIcon,
    label,
    href,
    isActive,
    badge,
    ...props
}) => {
    const { isLinkActive, variant } = useNavigationContext();
    const labelId = useId();
    const labelRef = useRef<HTMLSpanElement>(null);
    const linkActive =
        typeof isActive === "function"
            ? isActive(href)
            : (isActive ?? isLinkActive?.(href));

    const renderedIcon = (
        <NavigationItemIconRenderer
            icon={icon}
            activeIcon={activeIcon}
            isActive={linkActive}
        />
    );

    return renderNavItem(
        <Link
            {...props}
            className={composeRenderProps(props.className, (className) =>
                clsx(
                    NavigationItemStyles,
                    navigationItemLabelTypography(variant),
                    className
                )
            )}
            href={href}
            aria-current={linkActive ? "page" : undefined}
            // the label is next to a collapsed item instead of in it
            aria-labelledby={
                props["aria-labelledby"] ??
                (variant === "collapsed" && !props["aria-label"]
                    ? labelId
                    : undefined)
            }
            data-active={linkActive || undefined}
            data-variant={variant}
        >
            {variant === "collapsed" && badge ? (
                <BadgeAnchor badge={badge}>{renderedIcon}</BadgeAnchor>
            ) : (
                renderedIcon
            )}
            {variant === "expanded" && (
                <>
                    <span ref={labelRef} data-nav-label>
                        {label}
                    </span>{" "}
                    {badge}
                </>
            )}
        </Link>,
        label,
        variant,
        labelId,
        labelRef
    );
};
