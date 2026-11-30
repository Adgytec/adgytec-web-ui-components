import { clsx } from "clsx";
import { ChevronDown } from "lucide-react";
import { useObjectRef } from "react-aria";
import { Input } from "react-aria-components";
import {
    type CoreFieldProps,
    Field,
    FieldButton,
    FieldEditorColorStyles,
    FieldTypography,
    focusOnPointerDown,
    UnsetFieldStyles,
} from "@/components/Input/Field";
import type { RefProp } from "@/utils";
import styles from "./comboBoxTrigger.module.css";

/**
 * Props for the {@link ComboBoxTrigger} component.
 */
export interface ComboBoxTriggerProps
    extends Omit<CoreFieldProps, "leading" | "trailing">,
        RefProp<typeof Input, "inputRef"> {
    /** Placeholder text displayed when the combobox input is empty. */
    placeholder?: string;
    editorDir?: string;
}

/**
 * The composite editable text input and chevron dropdown trigger button for a {@link ComboBox}.
 */
export const ComboBoxTrigger: React.FC<ComboBoxTriggerProps> = ({
    placeholder,
    variant,
    inputRef,
    editorDir,
}) => {
    const ref = useObjectRef(inputRef);

    return (
        // invalid and disabled state is handled by Combobox
        <Field
            variant={variant}
            trailing={
                <FieldButton
                    className={clsx(styles["trigger"])}
                    icon={ChevronDown}
                />
            }
            onPointerDown={focusOnPointerDown(ref)}
        >
            <Input
                dir={editorDir}
                ref={ref}
                placeholder={placeholder}
                className={clsx(
                    UnsetFieldStyles,
                    FieldEditorColorStyles,
                    FieldTypography,
                    styles["input"]
                )}
            />
        </Field>
    );
};
