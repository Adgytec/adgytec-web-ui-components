import { clsx } from "clsx";
import {
    GridListItem as AriaGridListItem,
    composeRenderProps,
} from "react-aria-components";
import { useSplash } from "@/components/Splash";
import { getAriaCurrent, getNodeText, listItemStyle } from "../core";
import { ListItemContent } from "../ListItemContent";
import type { GridListItemProps } from "./types";

/**
 * Material Design 3 interactive grid list item component.
 *
 * Supports structured slot composition (`leading`, `overline`, `label`, `supporting`, `trailing`),
 * dynamic corner radius morphing on hover/focus/selection, touch ripple splash feedback,
 * contextual checkmark replacement on selection (`selectionIndicator`),
 * and automatic synchronization with nested selection controls (`Checkbox` with `slot="selection"`).
 *
 * Built on React Aria Components' `GridListItem` for use within a [`GridListBox`](src/components/List/GridListBox/GridListBox.tsx).
 * When used inside a `Virtualizer`, pass `data-list-first` on the first item and `data-list-last` on the last item to preserve rounded list bounds.
 * Pass `data-current` to the item whose content is open, for example in a pane, to make it look selected
 * and to set `aria-current`.
 * Supports keyboard navigation across interactive row elements (e.g. action buttons, switches) and row-level actions (`onAction`).
 *
 * @example
 * ```tsx
 * import {
 *     GridListBox,
 *     GridListItem,
 *     ListIcon,
 *     ListLabelText,
 *     ListSupportingText,
 *     ListAction,
 * } from "@adgytec/web-ui-components";
 * import { Star, Trash2 } from "lucide-react";
 *
 * <GridListBox selectionMode="multiple">
 *     <GridListItem
 *         id="starred-email"
 *         leading={<ListIcon icon={Star} />}
 *         label={<ListLabelText>Project Roadmap</ListLabelText>}
 *         supporting={<ListSupportingText>Updated yesterday by Alex</ListSupportingText>}
 *         trailing={[
 *             <ListAction
 *                 key="delete"
 *                 icon={Trash2}
 *                 aria-label="Delete item"
 *                 onPress={() => handleDelete()}
 *             />,
 *         ]}
 *     />
 * </GridListBox>
 * ```
 */
export const GridListItem: React.FC<GridListItemProps> = ({
    leading,
    overline,
    label,
    supporting,
    trailing,
    onPress,
    selectionIndicator,
    textValue = getNodeText(label),
    render,
    ...props
}) => {
    const { handlePress, splashInfo } = useSplash(onPress);

    return (
        <AriaGridListItem
            {...props}
            textValue={textValue}
            className={composeRenderProps(props.className, (className) =>
                clsx(listItemStyle, className)
            )}
            onPress={handlePress}
            data-list-item={true}
            render={(domProps, renderProps) => {
                const itemProps = {
                    ...domProps,
                    "aria-current": getAriaCurrent(domProps),
                };

                return render ? (
                    render(itemProps, renderProps)
                ) : (
                    <div {...itemProps} />
                );
            }}
        >
            {({ isSelected }) => (
                <ListItemContent
                    isSelected={isSelected}
                    splashInfo={splashInfo}
                    leading={leading}
                    overline={overline}
                    label={label}
                    supporting={supporting}
                    trailing={trailing}
                    selectionIndicator={selectionIndicator}
                />
            )}
        </AriaGridListItem>
    );
};
