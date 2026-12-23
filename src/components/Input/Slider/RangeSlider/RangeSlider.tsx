import clsx from "clsx";
import { ActiveTrackStyles, InactiveTrackStyles } from "../core";
import { SliderBase } from "../SliderBase";
import type { RangeSliderProps, RangeSliderType } from "./types";

/**
 * Material Design 3 dual-thumb range slider component.
 *
 * Allows users to choose a numeric range `[start, end]` using two independently draggable
 * thumbs. Displays an active filled track between the thumbs, supports step indicators
 * via [`SliderStops`](src/components/Input/Slider/SliderStops/SliderStops.tsx),
 * and an enforced minimum track size of 48px.
 *
 * @example
 * ```tsx
 * import { RangeSlider } from "@adgytec/web-ui-components";
 *
 * <RangeSlider
 *     label="Price Range"
 *     minValue={0}
 *     maxValue={1000}
 *     defaultValue={[100, 500]}
 *     step={25}
 *     showInBetweenSteps
 *     thumbLabels={["Minimum Price", "Maximum Price"]}
 * />
 * ```
 */
export const RangeSlider = <T extends RangeSliderType>({
    thumbLabels = ["Start", "End"],
    startName,
    endName,
    minValue = 0,
    maxValue = 100,
    step = 1,
    defaultValue = [minValue, minValue] as T,
    ...props
}: RangeSliderProps<T>) => {
    return (
        <SliderBase
            {...props}
            variant="range"
            minValue={minValue}
            maxValue={maxValue}
            step={step}
            defaultValue={defaultValue}
            thumbs={[
                { label: thumbLabels[0], name: startName },
                { label: thumbLabels[1], name: endName },
            ]}
            renderTrack={({ orientation, state }) => {
                const start = state.getThumbPercent(0);
                const end = state.getThumbPercent(1);
                const sizeKey =
                    orientation === "horizontal" ? "inlineSize" : "blockSize";

                return (
                    <>
                        <div
                            className={clsx(InactiveTrackStyles)}
                            data-orientation={orientation}
                            data-track="start"
                            style={{ [sizeKey]: `${start * 100}%` }}
                        />

                        <div
                            className={clsx(ActiveTrackStyles)}
                            data-orientation={orientation}
                            data-track="mid"
                            style={{ [sizeKey]: `${(end - start) * 100}%` }}
                        >
                            <div />
                        </div>

                        <div
                            className={clsx(InactiveTrackStyles)}
                            data-orientation={orientation}
                            data-track="end"
                            style={{ [sizeKey]: `${(1 - end) * 100}%` }}
                        />
                    </>
                );
            }}
        />
    );
};
