import clsx from "clsx";
import type { ReactNode } from "react";
import type { FieldErrorRenderProps } from "react-aria-components";
import { CharacterCount, type CharacterCountProps } from "../CharacterCount";
import type { CoreFieldGroupProps } from "../core";
import styles from "./countedText.module.css";

/**
 * Props for the {@link CountedText} component.
 */
export interface CountedTextProps
    extends Pick<CharacterCountProps, "count" | "maxLength"> {
    children?: ReactNode;
}

/**
 * The text below a field, with the character count at its end.
 */
export const CountedText: React.FC<CountedTextProps> = ({
    children,
    ...count
}) => {
    return (
        <span className={clsx(styles["counted-text"])}>
            {children && <span>{children}</span>}

            {/* keeps the two apart when screen readers read them as one text */}
            {children && " "}

            <CharacterCount className={clsx(styles["count"])} {...count} />
        </span>
    );
};

/**
 * Adds the character count to the description and the error of a field.
 */
export function addCharacterCount(
    { description, errorMessage }: CoreFieldGroupProps,
    count: CountedTextProps
): Pick<CoreFieldGroupProps, "description" | "errorMessage"> {
    return {
        description: <CountedText {...count}>{description}</CountedText>,
        errorMessage: (validation) => (
            <CountedText {...count}>
                {typeof errorMessage === "function"
                    ? errorMessage(validation)
                    : (errorMessage ??
                      // what a field without its own error shows
                      (
                          validation as Partial<FieldErrorRenderProps>
                      ).validationErrors?.join(" "))}
            </CountedText>
        ),
    };
}
