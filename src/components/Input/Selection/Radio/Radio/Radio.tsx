import { clsx } from "clsx";
import { useContext } from "react";
import {
    composeRenderProps,
    RadioButton,
    RadioField,
} from "react-aria-components";
import { listItemStyle } from "@/components/List";
import { typography } from "@/utils";
import { TapTarget } from "@/utils/tapTarget";
import { getStateDataAttrs, OptionLabel } from "../../core";
import { RadioGroupContext } from "../core";
import styles from "./radio.module.css";
import type { RadioProps } from "./types";

/**
 * A radio button control implementing Material Design 3 Radio guidelines.
 *
 * Designed for single-choice options within a [`RadioGroup`](src/components/Input/Selection/Radio/RadioGroup/RadioGroup.tsx).
 * Features animated selection dot scaling, an accessible touch target, interaction state layers,
 * and configurable label positioning. Built on React Aria's `RadioField` and `RadioButton`.
 *
 * @example
 * ```tsx
 * import { RadioGroup, Radio } from "@adgytec/web-ui-components";
 *
 * <RadioGroup label="Select an option">
 *     <Radio value="1">Option One</Radio>
 *     <Radio value="2" labelPlacement="start">Option Two</Radio>
 * </RadioGroup>
 * ```
 */
export const Radio: React.FC<RadioProps> = ({ labelPlacement, ...props }) => {
    const { labelPlacement: groupLabelPlacement, isSegmented: inGroup } =
        useContext(RadioGroupContext);
    const isSegmented = inGroup === true;
    const placement = labelPlacement ?? groupLabelPlacement ?? "end";

    return (
        <RadioField {...props}>
            {composeRenderProps(props.children, (children) => {
                const label = (
                    <OptionLabel isSegmented={isSegmented}>
                        {children}
                    </OptionLabel>
                );
                return (
                    <RadioButton
                        className={clsx(
                            styles["tokens"],
                            isSegmented
                                ? [listItemStyle, typography.bodyLarge]
                                : [styles["radio"], typography.labelLarge]
                        )}
                        data-segment={isSegmented || undefined}
                    >
                        {(buttonRenderProps) => {
                            const dataAttrs =
                                getStateDataAttrs(buttonRenderProps);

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
                                        <span
                                            className={clsx(
                                                styles["indicator-icon"]
                                            )}
                                            {...dataAttrs}
                                        />
                                    </span>

                                    {placement === "end" && label}
                                </>
                            );
                        }}
                    </RadioButton>
                );
            })}
        </RadioField>
    );
};
