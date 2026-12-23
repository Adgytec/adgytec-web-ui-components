import clsx from "clsx";
import type { ReactNode } from "react";
import styles from "./segmented.module.css";

/**
 * Props for the {@link OptionLabel} component.
 */
export interface OptionLabelProps {
    /** Whether the option is a row of a group, like an item of a list. */
    isSegmented: boolean;
    children?: ReactNode;
}

/** The label of a checkbox or radio. */
export const OptionLabel: React.FC<OptionLabelProps> = ({
    isSegmented,
    children,
}) =>
    isSegmented && children ? (
        <span className={clsx(styles["label"])}>{children}</span>
    ) : (
        children
    );
