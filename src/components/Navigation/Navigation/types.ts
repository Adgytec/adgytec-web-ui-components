import type { ReactNode } from "react";
import type { Variant } from "../core";

export type { Variant };

/**
 * Callback function signature used to determine whether a navigation link matching `href` is currently active.
 */
export type IsLinkActive = (href?: string) => boolean;

/**
 * Callback function signature used to determine whether a navigation button matching `prefix` is currently active.
 */
export type IsButtonActive = (prefix?: string) => boolean;

/**
 * Props for the root [`Navigation`](src/components/Navigation/Navigation/Navigation.tsx) container component.
 */
export interface NavigationProps extends React.ComponentPropsWithRef<"nav"> {
    /**
     * Header title or node displayed at the top of the navigation surface.
     */
    label?: ReactNode;

    /**
     * The semantic heading level for the navigation label heading (e.g. 1-6).
     *
     * @default 2
     */
    headingLevel?: number;

    /**
     * Callback function used by child [`NavigationLink`](src/components/Navigation/NavigationItem/NavigationLink/NavigationLink.tsx)
     * components to determine their active state from their `href`.
     */
    isLinkActive?: IsLinkActive;

    /**
     * Callback function used by child [`NavigationButton`](src/components/Navigation/NavigationItem/NavigationButton/NavigationButton.tsx)
     * components to determine their active state from their `prefix`.
     */
    isButtonActive?: IsButtonActive;

    /**
     * Root state identifier used for depth tracking and scroll position synchronization.
     *
     * @default "__root__"
     */
    stateID?: string;

    /**
     * Optional CSS class applied to the outer container `<div>` wrapping the navigation surface.
     */
    containerClassName?: string;

    /**
     * Visual display variant of the navigation drawer.
     *
     * - `"expanded"`: Standard full-width navigation drawer displaying full header titles and inline item labels.
     * - `"collapsed"`: Compact rail-style navigation displaying icons with tooltips, compact stacked labels, and collapsed section headers.
     *
     * @default "expanded"
     */
    variant?: Variant;

    /**
     * Accessible label of the button that closes the dialog the navigation is in.
     *
     * @default "Close"
     */
    closeAriaLabel?: string;
}
