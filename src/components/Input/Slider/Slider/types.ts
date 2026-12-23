import type { LucideIcon } from "lucide-react";
import type { Slider } from "react-aria-components";
import type { BaseSliderProps } from "../core";

/**
 * Props for the single-value [`Slider`](src/components/Input/Slider/Slider/Slider.tsx) component.
 */
export interface SliderProps<T extends number>
    extends Omit<React.ComponentPropsWithRef<typeof Slider<T>>, "children">,
        BaseSliderProps {
    /**
     * An icon displayed within the track (rendered for `medium`, `large`, and `extra-large` sizes).
     *
     * Dynamically transitions between the active track and an attachment on the thumb handle depending
     * on available track dimension and thumb progression. Automatically suppressed if the track dimension
     * falls below `minSizeForIcon` (72px for `medium`/`large`, 88px for `extra-large`, including a trackGap / 2 edge offset).
     */
    insetIcon?: LucideIcon;

    /**
     * An alternate icon displayed when the slider reaches its minimum value (e.g. a muted icon for a volume control).
     *
     * Dynamically transitions between the active track and thumb handle like `insetIcon`. Automatically
     * suppressed if the track dimension falls below `minSizeForIcon`.
     */
    minInsetIcon?: LucideIcon;

    /**
     * Accessible label (`aria-label`) for the slider thumb.
     */
    thumbLabel?: string;

    /**
     * Name of the value in a form.
     */
    name?: string;
}
