import clsx from "clsx";
import {
    ComboBox as AriaComboBox,
    composeRenderProps,
} from "react-aria-components";
import { FieldAutoSizeStyles, FieldGroup } from "@/components/Input/Field";
import { ComboBoxTags } from "./ComboBoxTags";
import type { ComboBoxProps } from "./types";

/**
 * An autocomplete combobox component combining a text input field with a searchable options list popover.
 *
 * Implements Material Design 3 guidelines for auto-complete search inputs, supporting single or multi-selection,
 * removable selection tag chips, keyboard navigation, and custom filter matching.
 *
 * @example
 * ```tsx
 * import {
 *     ComboBox,
 *     ComboBoxTrigger,
 *     SelectPopover,
 *     SelectList,
 *     SelectItem
 * } from '@adgytec/web-ui-components';
 *
 * <ComboBox label="Favorite Framework">
 *     <ComboBoxTrigger placeholder="Type to search..." />
 *     <SelectPopover>
 *         <SelectList>
 *             <SelectItem id="react" label="React" />
 *             <SelectItem id="vue" label="Vue" />
 *             <SelectItem id="svelte" label="Svelte" />
 *         </SelectList>
 *     </SelectPopover>
 * </ComboBox>
 * ```
 */
export const ComboBox = <
    T extends object,
    M extends "single" | "multiple" = "single",
>({
    label,
    description,
    errorMessage,
    hideMultiSelectionTags = false,
    selectedItemsAriaLabel = "Selected items",
    ...props
}: ComboBoxProps<T, M>) => {
    return (
        <AriaComboBox
            {...props}
            className={composeRenderProps(props.className, (className) =>
                clsx(FieldAutoSizeStyles, className)
            )}
        >
            {composeRenderProps(
                props.children,
                (children, { isDisabled, isInvalid }) => {
                    return (
                        <FieldGroup
                            label={label}
                            description={description}
                            errorMessage={errorMessage}
                            hasTrailing={true}
                            isInvalid={isInvalid}
                            isDisabled={isDisabled}
                        >
                            {children}

                            {props.selectionMode === "multiple" &&
                                !hideMultiSelectionTags && (
                                    <ComboBoxTags<T>
                                        label={selectedItemsAriaLabel}
                                        isDisabled={isDisabled}
                                        isReadOnly={props.isReadOnly}
                                    />
                                )}
                        </FieldGroup>
                    );
                }
            )}
        </AriaComboBox>
    );
};
