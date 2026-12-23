/** The state of a selection control, as React Aria passes it to the content of one. */
export interface SelectionState {
    isSelected: boolean;
    isHovered: boolean;
    isDisabled: boolean;
    isFocused: boolean;
    isFocusVisible: boolean;
    isPressed: boolean;
    isInvalid?: boolean;
    isReadOnly?: boolean;
}

/** The attributes that the styles of a selection control depend on. */
export function getStateDataAttrs(state: SelectionState) {
    return {
        "data-selected": state.isSelected || undefined,
        "data-hovered": state.isHovered || undefined,
        "data-disabled": state.isDisabled || undefined,
        "data-focused": state.isFocused || undefined,
        "data-focus-visible": state.isFocusVisible || undefined,
        "data-pressed": state.isPressed || undefined,
        "data-invalid": state.isInvalid || undefined,
        "data-readonly": state.isReadOnly || undefined,
    };
}
