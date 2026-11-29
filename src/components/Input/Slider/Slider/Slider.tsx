import clsx from "clsx";
import {
    Slider as AriaSlider,
    composeRenderProps,
    SliderTrack,
} from "react-aria-components";
import { useSize } from "@/utils";
import { Label } from "../../Field";
import {
    SliderColors,
    SliderSizeStyles,
    SliderStyles,
    TrackContainerStyles,
    TrackStyles,
} from "../core";
import { SliderIcon } from "../SliderIcon";
import { SliderStops } from "../SliderStops";
import { SliderThumb } from "../SliderThumb";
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
    label,
    thumbLabel,
    size = "small",
    step = 1,
    minValue = 0,
    maxValue = 100,
    showInBetweenSteps,
    insetIcon,
    minInsetIcon,
    maxStops,
    outputRenderer,
    orientation = "horizontal",
    ...props
}: SliderProps<T>) => {
    const { ref, width, height } = useSize();

    const sizeSupportsIcon = size !== "extra-small" && size !== "small";
    const iconSize = size === "extra-large" ? 32 : 24;

    const trackGap = 16;
    const dimension = orientation === "horizontal" ? width : height;
    const safeThumbValue =
        1 - (dimension - (iconSize + trackGap / 2)) / dimension;

    // Minimum track dimension required to render an icon without sticking to edges or colliding with the thumb
    // (72px for medium/large, 88px for extra-large, including a trackGap / 2 edge offset).
    const minSizeForIcon = 2 * (iconSize + trackGap / 2) + trackGap / 2;

    return (
        <AriaSlider
            minValue={minValue}
            maxValue={maxValue}
            step={step}
            orientation={orientation}
            {...props}
            className={composeRenderProps(props.className, (className) =>
                clsx(SliderStyles, SliderColors, className)
            )}
        >
            {({ orientation, state, isDisabled }) => {
                const thumbValue = state.getThumbPercent(0);

                let visibleIcon = insetIcon;
                if (thumbValue === 0 && minInsetIcon) {
                    visibleIcon = minInsetIcon;
                }

                if (dimension < minSizeForIcon) visibleIcon = undefined;

                const canRenderIcon = sizeSupportsIcon && visibleIcon;
                const safelyShowIcon = thumbValue > safeThumbValue;

                return (
                    <>
                        {label && <Label>{label}</Label>}

                        <div
                            className={clsx(TrackContainerStyles)}
                            data-orientation={orientation}
                            ref={ref}
                        >
                            <SliderTrack
                                className={clsx(
                                    TrackStyles,
                                    SliderSizeStyles(size)
                                )}
                            >
                                <div
                                    className={clsx(styles["visual-track"])}
                                    data-orientation={orientation}
                                >
                                    <div
                                        className={clsx(styles["active-track"])}
                                        data-orientation={orientation}
                                        style={{
                                            flexGrow: state.getThumbPercent(0),
                                        }}
                                    />

                                    <div
                                        className={clsx(
                                            styles["inactive-track"]
                                        )}
                                        style={{
                                            flexGrow:
                                                1 - state.getThumbPercent(0),
                                        }}
                                        data-orientation={orientation}
                                    />
                                </div>

                                {/* active track icon */}
                                {visibleIcon && (
                                    <SliderIcon
                                        icon={visibleIcon}
                                        size={iconSize}
                                        isDisabled={isDisabled}
                                        sliderOrientation={orientation}
                                        isVisible={
                                            canRenderIcon && safelyShowIcon
                                        }
                                    />
                                )}

                                <SliderThumb
                                    size={size}
                                    orientation={orientation}
                                    aria-label={thumbLabel}
                                    outputRenderer={outputRenderer}
                                >
                                    {/* default icon */}
                                    {visibleIcon && (
                                        <SliderIcon
                                            icon={visibleIcon}
                                            size={iconSize}
                                            isDisabled={isDisabled}
                                            sliderOrientation={orientation}
                                            isVisible={
                                                canRenderIcon &&
                                                !safelyShowIcon &&
                                                (!minInsetIcon ||
                                                    thumbValue > 0)
                                            }
                                            thumbIcon
                                        />
                                    )}

                                    {/* min inset icon */}
                                    {minInsetIcon && visibleIcon && (
                                        <SliderIcon
                                            icon={visibleIcon}
                                            size={iconSize}
                                            isDisabled={isDisabled}
                                            sliderOrientation={orientation}
                                            isVisible={
                                                canRenderIcon &&
                                                !safelyShowIcon &&
                                                thumbValue === 0
                                            }
                                            thumbIcon
                                        />
                                    )}
                                </SliderThumb>

                                <SliderStops
                                    minValue={minValue}
                                    maxValue={maxValue}
                                    step={step}
                                    orientation={orientation}
                                    showInBetweenSteps={showInBetweenSteps}
                                    maxStops={maxStops}
                                />
                            </SliderTrack>
                        </div>
                    </>
                );
            }}
        </AriaSlider>
    );
};
