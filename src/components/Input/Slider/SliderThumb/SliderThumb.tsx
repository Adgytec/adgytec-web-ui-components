import clsx from "clsx";
import { type RefObject, useLayoutEffect } from "react";
import { type Orientation, useObjectRef } from "react-aria";
import {
    SliderThumb as AriaSliderThumb,
    composeRenderProps,
} from "react-aria-components";
import type { OutputRenderer, SliderSize } from "../core";
import { SliderOutput } from "../SliderOutput";
import { SliderThumbStateContext } from "./context";
import styles from "./sliderThumb.module.css";

/**
 * Props for the [`SliderThumb`](src/components/Input/Slider/SliderThumb/SliderThumb.tsx) component.
 */
export interface SliderThumbProps
    extends React.ComponentPropsWithRef<typeof AriaSliderThumb> {
    /**
     * Layout orientation of the slider track.
     */
    orientation: Orientation;
    /**
     * Size variant determining the dimensions of the thumb handle.
     */
    size: SliderSize;
    /**
     * Custom renderer or static node for the thumb value tooltip output.
     *
     * Setting this explicitly to `null` disables and suppresses rendering the slider output badge entirely.
     *
     * @default undefined (renders default SliderOutput)
     */
    outputRenderer?: OutputRenderer;
    /**
     * Returns the text of a value, shown in the default bubble and read by screen readers.
     */
    getValueText?: (value: number, thumbIndex: number) => string;
}

/**
 * Sets the value text of the thumb. React Aria makes it with a number format, which can't
 * say things such as "1 minute, 5 seconds", and takes no other.
 */
const ThumbValueText = ({
    inputRef,
    text,
    defaultText,
}: {
    inputRef: RefObject<HTMLInputElement | null>;
    text: string;
    /** The text React Aria sets, which has to be replaced again when it changes. */
    defaultText: string;
}) => {
    // biome-ignore lint/correctness/useExhaustiveDependencies: see defaultText
    useLayoutEffect(() => {
        inputRef.current?.setAttribute("aria-valuetext", text);
    }, [inputRef, text, defaultText]);

    return null;
};

/**
 * Draggable handle component within a slider track.
 *
 * Wraps React Aria's `SliderThumb`, managing state transitions (drag, hover, focus),
 * hosting the [`SliderOutput`](src/components/Input/Slider/SliderOutput/SliderOutput.tsx)
 * value bubble, and rendering optional child elements (such as an attached [`SliderIcon`](src/components/Input/Slider/SliderIcon/SliderIcon.tsx)).
 *
 * @example
 * ```tsx
 * <SliderThumb
 *     index={0}
 *     size="medium"
 *     orientation="horizontal"
 *     aria-label="Volume level"
 * />
 * ```
 */
export const SliderThumb: React.FC<SliderThumbProps> = ({
    index = 0,
    orientation,
    size,
    outputRenderer,
    getValueText,
    inputRef: forwardedInputRef,
    ...props
}) => {
    const inputRef = useObjectRef(forwardedInputRef);

    return (
        <AriaSliderThumb
            index={index}
            {...props}
            inputRef={inputRef}
            className={composeRenderProps(props.className, (className) =>
                clsx(styles["thumb"], styles[size], className)
            )}
            data-orientation={orientation}
            data-slider-thumb
        >
            {composeRenderProps(props.children, (children, renderProps) => {
                const { state } = renderProps;
                const defaultText = state.getThumbValueLabel(index);
                const valueText =
                    getValueText?.(state.getThumbValue(index), index) ??
                    defaultText;

                const custom =
                    typeof outputRenderer === "function"
                        ? outputRenderer({ ...renderProps, thumbIndex: index })
                        : outputRenderer;
                const output = custom === undefined ? valueText : custom;
                const isText =
                    typeof output === "string" || typeof output === "number";

                return (
                    <>
                        <SliderThumbStateContext value={renderProps}>
                            {isText ? (
                                <SliderOutput>{output}</SliderOutput>
                            ) : (
                                output
                            )}
                        </SliderThumbStateContext>

                        {getValueText && (
                            <ThumbValueText
                                inputRef={inputRef}
                                text={valueText}
                                defaultText={`${state.getThumbValue(index)} ${defaultText}`}
                            />
                        )}

                        {children}
                    </>
                );
            })}
        </AriaSliderThumb>
    );
};
