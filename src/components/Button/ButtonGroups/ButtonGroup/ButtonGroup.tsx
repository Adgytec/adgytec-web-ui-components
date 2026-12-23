import { clsx } from "clsx";
import { useMemo } from "react";
import {
    ToggleButtonGroup as AriaToggleButtonGroup,
    composeRenderProps,
    Toolbar,
    type ToolbarProps,
} from "react-aria-components";
import { ButtonGroupContext } from "../../core/context";
import styles from "./buttonGroup.module.css";
import type { ButtonGroupProps } from "./types";

/**
 * Whether the group is for choosing toggle buttons. A group of other buttons must not be
 * one, as it would be a radio group without any radio buttons for screen readers.
 */
const selectsButtons = ({
    selectionMode,
    selectedKeys,
    defaultSelectedKeys,
    onSelectionChange,
}: ButtonGroupProps) =>
    [selectionMode, selectedKeys, defaultSelectedKeys, onSelectionChange].some(
        (prop) => prop !== undefined
    );

/**
 * A group container for related toggle buttons implementing Material Design 3 Button Groups.
 *
 * Displays buttons with consistent spacing and dynamic morphing padding animations when pressed.
 * Provides size, shape, color, and icon placement down to child buttons via context.
 *
 * Built on top of React Aria's `ToggleButtonGroup` supporting single or multiple selection modes.
 *
 * @example
 * ```tsx
 * <ButtonGroup selectionMode="single" color="tonal">
 *     <ToggleButton id="left" icon={AlignLeft} aria-label="Align Left" />
 *     <ToggleButton id="center" icon={AlignCenter} aria-label="Align Center" />
 *     <ToggleButton id="right" icon={AlignRight} aria-label="Align Right" />
 * </ButtonGroup>
 * ```
 */
export const ButtonGroup: React.FC<ButtonGroupProps> = ({
    size,
    shape,
    color,
    iconPlacement,
    ...props
}) => {
    const contextValue = useMemo(
        () => ({ size, shape, color, iconPlacement }),
        [size, shape, color, iconPlacement]
    );

    const groupProps = {
        ...props,
        className: composeRenderProps(props.className, (className) =>
            clsx(styles["button-group"], styles[size ?? "small"], className)
        ),
        "data-button-group": true,
    };

    return (
        <ButtonGroupContext value={contextValue}>
            {selectsButtons(props) ? (
                <AriaToggleButtonGroup {...groupProps} />
            ) : (
                // without the selection, a group has the same props as a toolbar
                <Toolbar {...(groupProps as unknown as ToolbarProps)} />
            )}
        </ButtonGroupContext>
    );
};
