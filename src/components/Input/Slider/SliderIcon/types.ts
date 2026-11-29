import type { LucideIcon } from "lucide-react";
import type { Orientation } from "react-aria";

export interface SliderIconProps {
    icon: LucideIcon;
    size: number;
    isDisabled: boolean;
    sliderOrientation: Orientation;
    thumbIcon?: boolean;
    isVisible?: boolean;
}
