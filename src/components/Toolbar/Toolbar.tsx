import clsx from "clsx";
import { mergeRefs } from "react-aria";
import {
    Toolbar as AriaToolbar,
    composeRenderProps,
} from "react-aria-components";
import { useSize } from "@/utils";
import styles from "./toolbar.module.css";
import type { ToolbarProps } from "./types";

/**
 * Segmented container for related action buttons, toggle buttons, and dividers, following
 * [Material 3 Toolbar](https://m3.material.io/) design patterns.
 *
 * Extends React Aria Components `Toolbar` with Material 3 styling and interactive behaviors:
 * - Manages single-tab-stop keyboard navigation across action items using arrow keys.
 * - Arranges child sections ({@link ToolbarGroup} and {@link ToolbarToggleButtonGroup}) into connected
 *   segmented pills with outer pill end-caps and inner `extra-small` corners.
 * - Dynamically tracks the toolbar's cross-axis size via `useSize` to scale `--md-sys-shape-corner-radius-full`
 *   proportionally for horizontal and vertical orientations.
 * - Supports horizontal and vertical orientations via the `orientation` prop.
 * - Supports `"docked"` and elevated `"floating"` display variants via `variant` (elevation applies to segments).
 * - Provides `"standard"` (surface container) and `"vibrant"` (primary container) color themes via `color`.
 * - Automatically adjusts button borders, shadows, and colors to seamlessly fit the toolbar surface.
 *
 * Configurable CSS tokens:
 * - `--md-toolbar-background`: Background color of toolbar segments.
 * - `--md-toolbar-button-background`: Background color for buttons within the toolbar.
 * - `--md-toolbar-toggle-button-background`: Background color for toggle buttons.
 * - `--md-toolbar-toggle-button-selected-background`: Background color for selected toggle buttons.
 * - `--md-toolbar-button-color`: Text and icon color for buttons within the toolbar.
 * - `--md-toolbar-toggle-button-color`: Text and icon color for toggle buttons within the toolbar.
 * - `--md-toolbar-toggle-button-selected-color`: Text and icon color for selected toggle buttons.
 *
 * @example
 * ```tsx
 * import {
 *     Divider,
 *     IconButton,
 *     ToggleIconButton,
 *     Toolbar,
 *     ToolbarGroup,
 *     ToolbarToggleButtonGroup,
 * } from "@adgytec/web-ui-components";
 * import { AlignCenter, AlignLeft, AlignRight, Bold, Italic } from "lucide-react";
 *
 * export function EditorToolbar() {
 *     return (
 *         <Toolbar aria-label="Editor actions" variant="floating">
 *             <ToolbarToggleButtonGroup selectionMode="single">
 *                 <ToggleIconButton id="left" icon={AlignLeft} aria-label="Align left" />
 *                 <ToggleIconButton id="center" icon={AlignCenter} aria-label="Align center" />
 *                 <ToggleIconButton id="right" icon={AlignRight} aria-label="Align right" />
 *             </ToolbarToggleButtonGroup>
 *             <ToolbarGroup>
 *                 <IconButton icon={Bold} aria-label="Bold" />
 *                 <Divider orientation="vertical" />
 *                 <IconButton icon={Italic} aria-label="Italic" />
 *             </ToolbarGroup>
 *         </Toolbar>
 *     );
 * }
 * ```
 */
export const Toolbar: React.FC<ToolbarProps> = ({
    variant = "docked",
    color = "standard",
    ref: consumerRef,
    ...props
}) => {
    const { ref, width, height } = useSize();
    const toolbarRef = mergeRefs(ref, consumerRef);

    return (
        <AriaToolbar
            {...props}
            ref={toolbarRef}
            className={composeRenderProps(props.className, (className) =>
                clsx(styles["toolbar"], className)
            )}
            style={composeRenderProps(props.style, (style, { orientation }) => {
                const radiusFull =
                    orientation === "horizontal" ? height / 2 : width / 2;

                return {
                    ...style,
                    "--md-sys-shape-corner-radius-full": `calc(${radiusFull} * var(--dp, 1px))`,
                } as React.CSSProperties;
            })}
            data-variant={variant}
            data-color={color}
        />
    );
};
