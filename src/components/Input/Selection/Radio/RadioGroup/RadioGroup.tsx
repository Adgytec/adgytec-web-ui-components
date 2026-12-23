import { clsx } from "clsx";
import {
    RadioGroup as AriaRadioGroup,
    composeRenderProps,
} from "react-aria-components";
import { SelectionGroupContent, selectionGroupStyle } from "../../core";
import { RadioGroupContext } from "../core";
import type { RadioGroupProps } from "./types";

/**
 * A container managing mutually exclusive [`Radio`](src/components/Input/Selection/Radio/Radio/Radio.tsx) options.
 *
 * Coordinates single-selection radio values, keyboard navigation arrow-key roving,
 * accessible labels, helper descriptions, and validation error messages.
 *
 * @example
 * ```tsx
 * import { RadioGroup, Radio } from "@adgytec/web-ui-components";
 *
 * <RadioGroup label="Delivery Speed" defaultValue="standard">
 *     <Radio value="standard">Standard (3-5 days)</Radio>
 *     <Radio value="express">Express (1-2 days)</Radio>
 *     <Radio value="overnight">Overnight</Radio>
 * </RadioGroup>
 * ```
 */
export const RadioGroup: React.FC<RadioGroupProps> = ({
    label,
    description,
    errorMessage,
    children,
    labelPlacement,
    ...props
}) => {
    return (
        <RadioGroupContext value={{ labelPlacement, isSegmented: true }}>
            <AriaRadioGroup
                {...props}
                className={composeRenderProps(props.className, (className) =>
                    clsx(selectionGroupStyle, className)
                )}
                data-radio-group
            >
                {({ isInvalid, isDisabled }) => (
                    <SelectionGroupContent
                        label={label}
                        description={description}
                        errorMessage={errorMessage}
                        isInvalid={isInvalid}
                        isDisabled={isDisabled}
                    >
                        {children}
                    </SelectionGroupContent>
                )}
            </AriaRadioGroup>
        </RadioGroupContext>
    );
};
