import clsx from "clsx";
import { useRef } from "react";
import {
    Slider as AriaSlider,
    composeRenderProps,
    SliderTrack,
} from "react-aria-components";
import { Transition } from "react-transition-group";
import { Icon } from "@/components/Icon";
import { useSize } from "@/utils";
import { Label } from "../../Field";
import {
    SliderColors,
    SliderSizeStyles,
    SliderStyles,
    TrackContainerStyles,
    TrackStyles,
} from "../core";
import { SliderStops } from "../SliderStops";
import { SliderThumb } from "../SliderThumb";
import styles from "./slider.module.css";
import type { SliderProps } from "./types";

/**
 * Material Design 3 single-value slider component.
 *
 * Allows users to choose a specific numeric value along a track using a draggable thumb.
 * Supports configurable sizes, step indicators via [`SliderStops`](src/components/Input/Slider/SliderStops/SliderStops.tsx),
 * inset icons with automatic minimum-value swapping, custom output formatting, and an enforced
 * minimum track size of 128px (horizontal width or vertical height).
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
    const iconRef = useRef(null);
    const thumbIconRef = useRef(null);
    const thumbIconMinIconRef = useRef(null);

    const sizeSupportsIcon = size !== "extra-small" && size !== "small";
    const iconSize = size === "extra-large" ? 32 : 24;

    const trackGap = 16;
    const dimension = orientation === "horizontal" ? width : height;
    const safeThumbValue =
        1 - (dimension - (iconSize + trackGap / 2)) / dimension;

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

                                <Transition
                                    nodeRef={iconRef}
                                    timeout={{
                                        enter: 0,
                                        exit: 150,
                                    }}
                                    mountOnEnter
                                    unmountOnExit
                                    in={canRenderIcon && safelyShowIcon}
                                >
                                    {(state) => (
                                        <Icon
                                            ref={iconRef}
                                            icon={visibleIcon!}
                                            size={iconSize}
                                            className={clsx(styles["icon"])}
                                            data-disabled={
                                                isDisabled || undefined
                                            }
                                            data-orientation={orientation}
                                            data-state={state}
                                        />
                                    )}
                                </Transition>

                                <SliderThumb
                                    size={size}
                                    orientation={orientation}
                                    aria-label={thumbLabel}
                                    outputRenderer={outputRenderer}
                                >
                                    <Transition
                                        nodeRef={thumbIconRef}
                                        timeout={{
                                            enter: 0,
                                            exit: 150,
                                        }}
                                        mountOnEnter
                                        unmountOnExit
                                        in={
                                            canRenderIcon &&
                                            !safelyShowIcon &&
                                            thumbValue > 0
                                        }
                                    >
                                        {(state) => (
                                            <Icon
                                                ref={thumbIconRef}
                                                icon={visibleIcon!}
                                                size={iconSize}
                                                className={clsx(
                                                    styles["thumb-icon"]
                                                )}
                                                data-disabled={
                                                    isDisabled || undefined
                                                }
                                                data-orientation={orientation}
                                                data-state={state}
                                            />
                                        )}
                                    </Transition>

                                    <Transition
                                        nodeRef={thumbIconMinIconRef}
                                        timeout={{
                                            enter: 0,
                                            exit: 150,
                                        }}
                                        mountOnEnter
                                        unmountOnExit
                                        in={
                                            canRenderIcon &&
                                            !safelyShowIcon &&
                                            thumbValue === 0
                                        }
                                    >
                                        {(state) => (
                                            <Icon
                                                ref={thumbIconMinIconRef}
                                                icon={visibleIcon!}
                                                size={iconSize}
                                                className={clsx(
                                                    styles["thumb-icon"]
                                                )}
                                                data-disabled={
                                                    isDisabled || undefined
                                                }
                                                data-orientation={orientation}
                                                data-state={state}
                                            />
                                        )}
                                    </Transition>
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
