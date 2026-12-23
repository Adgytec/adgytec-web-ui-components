import type { Slider } from "react-aria-components";
import type { BaseSliderProps } from "../core";

type Tuple<T> = [T, T];

/**
 * Tuple representing the start and end values `[start, end]` of a range slider.
 */
export type RangeSliderType = Tuple<number>;

/**
 * Props for the dual-thumb [`RangeSlider`](src/components/Input/Slider/RangeSlider/RangeSlider.tsx) component.
 */
export interface RangeSliderProps<T extends RangeSliderType>
    extends Omit<React.ComponentPropsWithRef<typeof Slider<T>>, "children">,
        BaseSliderProps {
    /**
     * Accessible labels (`[startThumbLabel, endThumbLabel]`) for the start and end thumbs,
     * read with the label of the slider.
     *
     * @default ["Start", "End"]
     */
    thumbLabels?: Tuple<string>;

    /**
     * Name of the start value in a form.
     */
    startName?: string;

    /**
     * Name of the end value in a form.
     */
    endName?: string;
}
