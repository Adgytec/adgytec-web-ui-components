import type { ColorSwatchPickerItem as AriaColorSwatchPickerItem } from "react-aria-components";
import type { BaseColorSwatchProps } from "../core";

/**
 * Props for the {@link ColorSwatchPickerItem} component.
 * Extends React Aria Components `ColorSwatchPickerItem` (omitting `children`) with optional
 * Material 3 `size` and `shape` overrides, state layer animations, accessible focus indicators,
 * and selection checkmark rendering.
 */
export interface ColorSwatchPickerItemProps
    extends Omit<
            React.ComponentPropsWithRef<typeof AriaColorSwatchPickerItem>,
            "children"
        >,
        BaseColorSwatchProps {}
