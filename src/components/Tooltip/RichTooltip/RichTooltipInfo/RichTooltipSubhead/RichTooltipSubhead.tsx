import clsx from "clsx";
import { useContext } from "react";
import { Heading } from "react-aria-components";
import { typography } from "@/utils";
import { RichTooltipContext } from "../../core";

/**
 * Props for the {@link RichTooltipSubhead} component.
 * Extends React Aria Components `Heading` props.
 */
export interface RichTooltipSubheadProps
    extends React.ComponentPropsWithRef<typeof Heading> {}

/**
 * Heading title component for a {@link RichTooltip}.
 *
 * Extends React Aria Components `Heading` and styles the title text using
 * Material 3 `typography.titleSmall`.
 *
 * @example
 * ```tsx
 * import { RichTooltipSubhead } from "@adgytec/web-ui-components";
 *
 * export function Example() {
 *     return <RichTooltipSubhead>New Feature Available</RichTooltipSubhead>;
 * }
 * ```
 */
export const RichTooltipSubhead: React.FC<RichTooltipSubheadProps> = ({
    level = 3,
    className,
    ...props
}) => {
    const { subheadId } = useContext(RichTooltipContext);

    return (
        <Heading
            id={subheadId}
            level={level}
            className={clsx(typography.titleSmall, className)}
            {...props}
        />
    );
};
