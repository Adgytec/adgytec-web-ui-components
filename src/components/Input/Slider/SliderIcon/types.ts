import type { LucideIcon } from "lucide-react";
import type { Orientation } from "react-aria";

/**
 * Props for the [`SliderIcon`](src/components/Input/Slider/SliderIcon/SliderIcon.tsx) component.
 */
export interface SliderIconProps {
    /**
     * Lucide icon component to render.
     */
    icon: LucideIcon;
    /**
     * Dimension in pixels for the icon's width and height.
     */
    size: number;
    /**
     * Whether the parent slider is in a disabled state.
     */
    isDisabled: boolean;
    /**
     * Layout orientation of the slider track (`"horizontal"` or `"vertical"`).
     */
    sliderOrientation: Orientation;
    /**
     * Whether the icon is rendered attached to the thumb handle rather than inside the active track.
     *
     * @default false
     */
    thumbIcon?: boolean;
    /**
     * Whether the icon is currently visible, controlling transition scale animations.
     *
     * @default false
     */
    isVisible?: boolean;
}
