import clsx from "clsx";
import { ActiveTrackStyles, InactiveTrackStyles } from "../core";
import { SliderBase } from "../SliderBase";
import { isSameValue } from "../SliderStops/core";
import styles from "./centeredSlider.module.css";
import type { CenteredSliderProps } from "./types";

const CENTER = 0.5;

/**
 * Material Design 3 centered slider component.
 *
 * Visualizes deviation from a central neutral point (the midpoint between `minValue` and `maxValue`).
 * The active track fills outward from the center towards the thumb in either direction,
 * making it ideal for balance, pan, exposure, or plus/minus adjustments.
 * Supports configurable sizes, step indicators, and an enforced minimum track size of 48px.
 *
 * @example
 * ```tsx
 * import { CenteredSlider } from "@adgytec/web-ui-components";
 *
 * <CenteredSlider
 *     label="Stereo Balance"
 *     minValue={-50}
 *     maxValue={50}
 *     defaultValue={0}
 *     step={5}
 *     showInBetweenSteps
 *     thumbLabel="Balance"
 * />
 * ```
 */
export const CenteredSlider = <T extends number>({
    thumbLabel,
    name,
    minValue = 0,
    maxValue = 100,
    step = 1,
    defaultValue = ((minValue + maxValue) / 2) as T,
    ...props
}: CenteredSliderProps<T>) => {
    return (
        <SliderBase
            {...props}
            variant="centered"
            minValue={minValue}
            maxValue={maxValue}
            step={step}
            defaultValue={defaultValue}
            thumbs={[{ label: thumbLabel, name }]}
            renderTrack={({ orientation, state, isDisabled }) => {
                const percent = state.getThumbPercent(0);
                const thumbValue = isSameValue(percent, CENTER)
                    ? CENTER
                    : percent;
                const sizeKey =
                    orientation === "horizontal" ? "inlineSize" : "blockSize";

                const activeDirection =
                    thumbValue < CENTER
                        ? "start"
                        : thumbValue > CENTER
                          ? "end"
                          : undefined;

                const inactiveTrack = (track: "start" | "end") => {
                    const length =
                        track === "start" ? thumbValue : 1 - thumbValue;

                    return (
                        <div
                            className={clsx(
                                InactiveTrackStyles,
                                styles["inactive-track"]
                            )}
                            data-active-direction={
                                activeDirection === track || undefined
                            }
                            data-track={track}
                            data-orientation={orientation}
                            data-mid={!activeDirection || undefined}
                            data-disabled={isDisabled || undefined}
                            style={{
                                [sizeKey]: `${Math.min(length, CENTER) * 100}%`,
                            }}
                        />
                    );
                };

                return (
                    <>
                        {inactiveTrack("start")}

                        <div
                            className={clsx(ActiveTrackStyles)}
                            data-orientation={orientation}
                            data-track="mid"
                            data-disabled={isDisabled || undefined}
                            style={{
                                [sizeKey]: `${Math.abs(thumbValue - CENTER) * 100}%`,
                            }}
                        >
                            <div data-direction={activeDirection} />
                        </div>

                        {inactiveTrack("end")}
                    </>
                );
            }}
        />
    );
};
