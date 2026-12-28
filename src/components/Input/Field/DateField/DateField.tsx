import clsx from "clsx";
import type { DateValue } from "react-aria";
import {
    DateField as AriaDateField,
    composeRenderProps,
    GroupContext,
} from "react-aria-components";
import {
    DateInput,
    DateSegment,
    Field,
    FieldAutoSizeStyles,
    FieldGroup,
} from "../Field";
import type { DateFieldProps } from "./types";

/**
 * An accessible date input field allowing users to enter and edit date values using keyboard navigation.
 *
 * Implements Material Design 3 Text Field container styling with segment-based date editing,
 * internationalization, keyboard increment/decrement, and filled/outlined variants.
 *
 * @example
 * ```tsx
 * import { DateField } from "@adgytec/web-ui-components";
 * import { today, getLocalTimeZone } from "@internationalized/date";
 *
 * <DateField
 *     label="Birth Date"
 *     description="Please enter your date of birth"
 *     defaultValue={today(getLocalTimeZone())}
 * />
 * ```
 *
 * @example
 * ```tsx
 * // Outlined variant with validation
 * import { DateField } from "@adgytec/web-ui-components";
 *
 * <DateField
 *     variant="outlined"
 *     label="Event Date"
 *     isRequired
 * />
 * ```
 */
export const DateField = <T extends DateValue>({
    label,
    errorMessage,
    description,

    leading,
    trailing,
    variant,

    dateInputRef,
    ...props
}: DateFieldProps<T>) => {
    return (
        <AriaDateField
            {...props}
            className={composeRenderProps(props.className, (className) =>
                clsx(FieldAutoSizeStyles, className)
            )}
        >
            {({ isInvalid, isDisabled }) => (
                <FieldGroup
                    label={label}
                    description={description}
                    errorMessage={errorMessage}
                    hasLeading={leading ? true : undefined}
                    hasTrailing={trailing ? true : undefined}
                    isInvalid={isInvalid}
                    isDisabled={isDisabled}
                >
                    <Field
                        leading={leading}
                        trailing={trailing}
                        variant={variant}
                        isInvalid={isInvalid}
                        isDisabled={isDisabled}
                    >
                        {/* the field is the labelled group, and has the same id */}
                        <GroupContext
                            value={{
                                role: "presentation",
                                isInvalid,
                                isDisabled,
                            }}
                        >
                            <DateInput ref={dateInputRef}>
                                {(segment) => <DateSegment segment={segment} />}
                            </DateInput>
                        </GroupContext>
                    </Field>
                </FieldGroup>
            )}
        </AriaDateField>
    );
};
