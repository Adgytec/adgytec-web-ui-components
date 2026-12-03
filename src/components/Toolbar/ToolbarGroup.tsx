import clsx from "clsx";
import { composeRenderProps, Group } from "react-aria-components";
import styles from "./toolbar.module.css";

/**
 * Props for the {@link ToolbarGroup} component.
 * Extends React Aria Components `Group` props.
 */
export interface ToolbarGroupProps
    extends React.ComponentPropsWithRef<typeof Group> {}

/**
 * Segment wrapper for grouping action buttons, standalone toggle buttons, or dividers inside a {@link Toolbar}.
 *
 * Extends React Aria Components `Group` to render a styled toolbar section with surface background,
 * internal padding, floating elevation (when `variant="floating"`), and outer pill / inner `extra-small`
 * corner rounding based on its position within the toolbar.
 *
 * @example
 * ```tsx
 * import {
 *     IconButton,
 *     Toolbar,
 *     ToolbarGroup,
 * } from "@adgytec/web-ui-components";
 * import { Bold, Italic, Underline } from "lucide-react";
 *
 * export function Example() {
 *     return (
 *         <Toolbar aria-label="Text formatting">
 *             <ToolbarGroup aria-label="Font styles">
 *                 <IconButton icon={Bold} aria-label="Bold" />
 *                 <IconButton icon={Italic} aria-label="Italic" />
 *                 <IconButton icon={Underline} aria-label="Underline" />
 *             </ToolbarGroup>
 *         </Toolbar>
 *     );
 * }
 * ```
 */
export const ToolbarGroup: React.FC<ToolbarGroupProps> = (props) => {
    return (
        <Group
            {...props}
            className={composeRenderProps(props.className, (className) =>
                clsx(styles["section"], className)
            )}
        />
    );
};
