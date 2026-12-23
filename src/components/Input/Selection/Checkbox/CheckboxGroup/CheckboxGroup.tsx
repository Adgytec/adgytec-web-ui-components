import clsx from "clsx";
import {
    CheckboxGroup as AriaCheckboxGroup,
    composeRenderProps,
} from "react-aria-components";
import { SelectionGroupContent, selectionGroupStyle } from "../../core";
import { CheckboxGroupContext } from "../core";
import type { CheckboxGroupProps } from "./types";

/**
 * A container managing a set of related [`Checkbox`](src/components/Input/Checkbox/Checkbox.tsx) controls.
 *
 * Coordinates group selection values, accessible group labels, helper descriptions,
 * and error validation messages.
 *
 * @example
 * ```tsx
 * import { CheckboxGroup, Checkbox } from "@adgytec/web-ui-components";
 *
 * <CheckboxGroup label="Notification Preferences">
 *     <Checkbox value="email">Email</Checkbox>
 *     <Checkbox value="sms">SMS</Checkbox>
 *     <Checkbox value="push">Push notifications</Checkbox>
 * </CheckboxGroup>
 * ```
 */
export const CheckboxGroup: React.FC<CheckboxGroupProps> = ({
    label,
    description,
    errorMessage,
    children,
    labelPlacement,
    ...props
}) => {
    return (
        <CheckboxGroupContext value={{ labelPlacement, isSegmented: true }}>
            <AriaCheckboxGroup
                {...props}
                className={composeRenderProps(props.className, (className) =>
                    clsx(selectionGroupStyle, className)
                )}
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
            </AriaCheckboxGroup>
        </CheckboxGroupContext>
    );
};
