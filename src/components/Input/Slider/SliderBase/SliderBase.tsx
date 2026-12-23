import clsx from "clsx";
import type { ReactNode, Ref } from "react";
import {
    Slider as AriaSlider,
    composeRenderProps,
    type SliderRenderProps,
    SliderTrack,
} from "react-aria-components";
import { Label } from "../../Field";
import {
    type BaseSliderProps,
    SliderColors,
    SliderSizeStyles,
    SliderStyles,
    type SliderVariant,
    TrackContainerStyles,
    TrackStyles,
    VisualTrackStyles,
} from "../core";
import { type CoveredRange, SliderStops } from "../SliderStops";
import { SliderThumb } from "../SliderThumb";
import { getThumbHitAreas } from "./hitArea";

/** What sets one thumb of a slider apart from the others. */
export interface SliderThumbOptions {
    /** Accessible label of the thumb, read with the label of the slider. */
    label?: string;
    /** Name of the thumb's value in a form. */
    name?: string;
}

export interface SliderBaseProps<T extends number | number[]>
    extends Omit<
            React.ComponentPropsWithRef<typeof AriaSlider<T>>,
            "children" | "minValue" | "maxValue" | "step"
        >,
        BaseSliderProps {
    minValue: number;
    maxValue: number;
    step: number;
    /** Which part of the track counts as active. */
    variant: SliderVariant;
    /** The thumbs, in the order of their values. */
    thumbs: SliderThumbOptions[];
    /** Ref to the container of the track, whose content is as large as the track. */
    trackContainerRef?: Ref<HTMLDivElement>;
    /** Renders the parts of the track. */
    renderTrack: (props: SliderRenderProps) => ReactNode;
    /** Renders what is on top of the track and its stops. */
    renderTrackContent?: (props: SliderRenderProps) => ReactNode;
    /** Renders what is attached to the thumb. */
    renderThumbContent?: (props: SliderRenderProps) => ReactNode;
    /** The part of the track that is covered, where no stops are shown. */
    getCoveredRange?: (props: SliderRenderProps) => CoveredRange | undefined;
}

/**
 * What the sliders share: the label, the track with its stops, and the thumbs.
 * Each slider adds how its track is filled.
 */
export const SliderBase = <T extends number | number[]>({
    label,
    size = "small",
    minValue,
    maxValue,
    step,
    showInBetweenSteps,
    maxStops,
    outputRenderer,
    getValueText,
    variant,
    thumbs,
    trackContainerRef,
    renderTrack,
    renderTrackContent,
    renderThumbContent,
    getCoveredRange,
    ...props
}: SliderBaseProps<T>) => {
    return (
        <AriaSlider
            {...props}
            minValue={minValue}
            maxValue={maxValue}
            step={step}
            className={composeRenderProps(props.className, (className) =>
                clsx(SliderStyles, SliderColors, className)
            )}
        >
            {(renderProps) => {
                const { orientation, state } = renderProps;
                const hitAreas = getThumbHitAreas({
                    values: state.values,
                    minValue,
                    maxValue,
                    step,
                });

                return (
                    <>
                        {label && <Label>{label}</Label>}

                        <div
                            className={clsx(TrackContainerStyles)}
                            data-orientation={orientation}
                            ref={trackContainerRef}
                        >
                            <SliderTrack
                                className={clsx(
                                    TrackStyles,
                                    SliderSizeStyles(size)
                                )}
                            >
                                <div
                                    className={clsx(VisualTrackStyles)}
                                    data-variant={variant}
                                    data-orientation={orientation}
                                >
                                    {renderTrack(renderProps)}
                                </div>

                                <SliderStops
                                    slider={variant}
                                    minValue={minValue}
                                    maxValue={maxValue}
                                    step={step}
                                    orientation={orientation}
                                    showInBetweenSteps={showInBetweenSteps}
                                    maxStops={maxStops}
                                    coveredRange={getCoveredRange?.(
                                        renderProps
                                    )}
                                />

                                {renderTrackContent?.(renderProps)}

                                {thumbs.map((thumb, i) => (
                                    <SliderThumb
                                        // biome-ignore lint/suspicious/noArrayIndexKey: a thumb is identified by its index
                                        key={i}
                                        index={i}
                                        size={size}
                                        orientation={orientation}
                                        aria-label={thumb.label}
                                        name={thumb.name}
                                        outputRenderer={outputRenderer}
                                        getValueText={getValueText}
                                        data-hit-area={hitAreas[i]}
                                    >
                                        {renderThumbContent?.(renderProps)}
                                    </SliderThumb>
                                ))}
                            </SliderTrack>
                        </div>
                    </>
                );
            }}
        </AriaSlider>
    );
};
