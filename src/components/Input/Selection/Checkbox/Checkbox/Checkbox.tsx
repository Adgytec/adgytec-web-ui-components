import clsx from "clsx";
import { useContext } from "react";
import {
    CheckboxButton,
    CheckboxField,
    composeRenderProps,
} from "react-aria-components";
import { listItemStyle } from "@/components/List";
import { typography } from "@/utils";
import { TapTarget } from "@/utils/tapTarget";
import { getStateDataAttrs, OptionLabel } from "../../core";
import { CheckboxGroupContext } from "../core";
import styles from "./checkbox.module.css";
import type { CheckboxProps } from "./types";

/**
 * A checkbox control implementing Material Design 3 Checkbox guidelines.
 *
 * Supports unchecked, checked, and indeterminate states with animated SVG paths,
 * accessible keyboard activation, state layers, and flexible label positioning.
 * Built on React Aria's `CheckboxField` and `CheckboxButton` components.
 *
 * @example
 * ```tsx
 * import { Checkbox } from "@adgytec/web-ui-components";
 *
 * <Checkbox isSelected={agree} onChange={setAgree}>
 *     I accept the terms and conditions
 * </Checkbox>
 * ```
 *
 * @example
 * ```tsx
 * // Indeterminate checkbox with start label placement
 * import { Checkbox } from "@adgytec/web-ui-components";
 *
 * <Checkbox isIndeterminate labelPlacement="start">
 *     Select all items
 * </Checkbox>
 * ```
 */
export const Checkbox: React.FC<CheckboxProps> = ({
    labelPlacement,
    ...props
}) => {
    const { labelPlacement: groupLabelPlacement, isSegmented: inGroup } =
        useContext(CheckboxGroupContext);
    const isSegmented = inGroup === true && props.slot !== "selection";
    const placement = labelPlacement ?? groupLabelPlacement ?? "end";

    return (
        <CheckboxField {...props} data-checkbox>
            {composeRenderProps(props.children, (children) => {
                const label = (
                    <OptionLabel isSegmented={isSegmented}>
                        {children}
                    </OptionLabel>
                );

                return (
                    <CheckboxButton
                        className={clsx(
                            styles["tokens"],
                            isSegmented
                                ? [listItemStyle, typography.bodyLarge]
                                : [styles["checkbox"], typography.labelLarge]
                        )}
                        data-segment={isSegmented || undefined}
                    >
                        {(buttonRenderProps) => {
                            const { isSelected, isIndeterminate } =
                                buttonRenderProps;

                            const dataAttrs = {
                                ...getStateDataAttrs(buttonRenderProps),
                                "data-indeterminate":
                                    isIndeterminate || undefined,
                                "data-filled":
                                    isSelected || isIndeterminate || undefined,
                            };

                            return (
                                <>
                                    {placement === "start" && label}

                                    <span
                                        className={clsx(
                                            styles["indicator"],
                                            // the whole row can be pressed
                                            !isSegmented && TapTarget
                                        )}
                                        {...dataAttrs}
                                    >
                                        <svg
                                            viewBox="0 0 18 18"
                                            aria-hidden="true"
                                            key={
                                                isIndeterminate
                                                    ? "indeterminate"
                                                    : "check"
                                            }
                                            className={styles["svg"]}
                                            {...dataAttrs}
                                        >
                                            {isIndeterminate ? (
                                                <rect
                                                    x={1}
                                                    y={7.5}
                                                    width={16}
                                                    height={3}
                                                />
                                            ) : (
                                                <polyline points="2 9 7 14 16 4" />
                                            )}
                                        </svg>
                                    </span>

                                    {placement === "end" && label}
                                </>
                            );
                        }}
                    </CheckboxButton>
                );
            })}
        </CheckboxField>
    );
};
