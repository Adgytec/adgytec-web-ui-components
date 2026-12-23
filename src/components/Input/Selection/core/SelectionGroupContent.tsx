import clsx from "clsx";
import type { ReactNode } from "react";
import { listBoxAlignYStyle, listBoxStyle } from "@/components/List";
import { FieldGroup } from "../../Field";
import styles from "./segmented.module.css";
import type { CoreSelectionGroupProps } from "./selection";

/** CSS class of a group of selection controls. */
export const selectionGroupStyle = styles["group"];

/**
 * Props for the {@link SelectionGroupContent} component.
 */
export interface SelectionGroupContentProps
    extends Omit<CoreSelectionGroupProps, "labelPlacement"> {
    isInvalid: boolean;
    isDisabled: boolean;
    children?: ReactNode;
}

/**
 * What `CheckboxGroup` and `RadioGroup` show: the options as a segmented list, with the
 * label, description and error message of a field around them.
 */
export const SelectionGroupContent: React.FC<SelectionGroupContentProps> = ({
    children,
    ...props
}) => {
    return (
        <FieldGroup {...props}>
            <div
                className={clsx(
                    listBoxStyle,
                    listBoxAlignYStyle("center"),
                    styles["options"]
                )}
            >
                {children}
            </div>
        </FieldGroup>
    );
};
