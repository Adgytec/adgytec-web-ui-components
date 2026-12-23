/**
 * Renders a toggle button without its pressed state for screen readers.
 *
 * The media toggles are named after what pressing them does, such as "Pause", so
 * announcing them as pressed too would say the opposite. Pass it as `render`.
 */
export const withoutPressed = ({
    "aria-pressed": _,
    ...props
}: React.ComponentPropsWithRef<"button">) => <button {...props} />;
