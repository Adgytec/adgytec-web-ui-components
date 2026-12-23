import clsx from "clsx";
import type { SliderRenderProps } from "react-aria-components";
import { useSize } from "@/utils";
import { InactiveTrackStyles } from "../core";
import { SliderBase } from "../SliderBase";
import { SliderIcon } from "../SliderIcon";
import { getIconPlacement } from "./iconPlacement";
import styles from "./slider.module.css";
import type { SliderProps } from "./types";

/**
 * Material Design 3 single-value slider component.
 *
 * Allows users to choose a specific numeric value along a track using a draggable thumb.
 * Supports configurable sizes, step indicators via [`SliderStops`](src/components/Input/Slider/SliderStops/SliderStops.tsx),
 * adaptive inset icons with animated track-to-thumb transitions via [`SliderIcon`](src/components/Input/Slider/SliderIcon/SliderIcon.tsx)
 * (requiring a minimum track dimension of `minSizeForIcon = 2 * (iconSize + trackGap / 2) + trackGap / 2` to render without sticking to edges),
 * automatic minimum-value icon swapping, custom output formatting, and an enforced
 * minimum track size of 48px (horizontal inline or vertical block dimension).
 *
 * @example
 * ```tsx
 * import { Slider } from "@adgytec/web-ui-components";
 * import { Volume2, VolumeX } from "lucide-react";
 *
 * <Slider
 *     label="Volume"
 *     minValue={0}
 *     maxValue={100}
 *     defaultValue={50}
 *     size="medium"
 *     insetIcon={Volume2}
 *     minInsetIcon={VolumeX}
 * />
 * ```
 */
export const Slider = <T extends number>({
    thumbLabel,
    name,
    size = "small",
    step = 1,
    minValue = 0,
    maxValue = 100,
    insetIcon,
    minInsetIcon,
    ...props
}: SliderProps<T>) => {
    const { ref, width, height } = useSize();

    const iconSize = size === "extra-large" ? 32 : 24;
    const fitsIcon = size !== "extra-small" && size !== "small";

    const placeIcon = ({
        state,
        orientation,
    }: Pick<SliderRenderProps, "state" | "orientation">) => {
        const thumbPercent = state.getThumbPercent(0);
        const isMin = thumbPercent === 0 && minInsetIcon !== undefined;
        if (!fitsIcon || !(isMin || insetIcon)) return undefined;

        const placement = getIconPlacement({
            thumbPercent,
            iconSize,
            trackLength: orientation === "horizontal" ? width : height,
        });
        return placement && { ...placement, isMin };
    };

    return (
        <SliderBase
            {...props}
            variant="standard"
            size={size}
            minValue={minValue}
            maxValue={maxValue}
            step={step}
            thumbs={[{ label: thumbLabel, name }]}
            trackContainerRef={ref}
            renderTrack={({ orientation, state }) => {
                const thumbPercent = state.getThumbPercent(0);

                return (
                    <>
                        <div
                            className={clsx(styles["active-track"])}
                            data-orientation={orientation}
                            style={{ flexGrow: thumbPercent }}
                        />

                        <div
                            className={clsx(InactiveTrackStyles)}
                            data-orientation={orientation}
                            data-track="end"
                            style={{ flexGrow: 1 - thumbPercent }}
                        />
                    </>
                );
            }}
            getCoveredRange={placeIcon}
            renderTrackContent={(renderProps) =>
                insetIcon && (
                    <SliderIcon
                        icon={insetIcon}
                        size={iconSize}
                        isDisabled={renderProps.isDisabled}
                        sliderOrientation={renderProps.orientation}
                        isVisible={placeIcon(renderProps)?.place === "track"}
                    />
                )
            }
            renderThumbContent={(renderProps) => {
                const icon = placeIcon(renderProps);
                const onThumb = icon?.place === "thumb";
                const iconProps = {
                    size: iconSize,
                    isDisabled: renderProps.isDisabled,
                    sliderOrientation: renderProps.orientation,
                    thumbIcon: true,
                };

                return (
                    <>
                        {insetIcon && (
                            <SliderIcon
                                {...iconProps}
                                icon={insetIcon}
                                isVisible={onThumb && !icon.isMin}
                            />
                        )}

                        {minInsetIcon && (
                            <SliderIcon
                                {...iconProps}
                                icon={minInsetIcon}
                                isVisible={onThumb && icon.isMin}
                            />
                        )}
                    </>
                );
            }}
        />
    );
};
