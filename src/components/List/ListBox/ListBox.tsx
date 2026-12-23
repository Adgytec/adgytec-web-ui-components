import clsx from "clsx";
import {
    ListBox as AriaListBox,
    composeRenderProps,
    Provider,
} from "react-aria-components";
import {
    GridListBoxContext,
    ListBoxConfigContext,
    listBoxAlignYStyle,
    listBoxStyle,
} from "../core";
import type { ListBoxProps } from "./types";

/**
 * Material Design 3 List container component.
 *
 * Coordinates vertical indexing of items, keyboard navigation, single/multiple selection,
 * unified vertical alignment of elements (`alignY`), and contextual selection indicator placement (`selectionIndicator`).
 *
 * Built on React Aria Components' `ListBox`, omitting the `layout` prop in favor of Material 3 vertical list styling.
 * For lists with nested interactive elements (such as buttons or switches) and two-dimensional keyboard navigation,
 * see [`GridListBox`](src/components/List/GridListBox/GridListBox.tsx).
 *
 * @example
 * ```tsx
 * import {
 *     ListBox,
 *     ListItem,
 *     ListIcon,
 *     ListLabelText,
 *     ListSupportingText,
 * } from "@adgytec/web-ui-components";
 * import { Mail } from "lucide-react";
 *
 * <ListBox selectionMode="single" selectionIndicator="leading">
 *     <ListItem
 *         id="inbox"
 *         leading={<ListIcon icon={Mail} />}
 *         label={<ListLabelText>Inbox</ListLabelText>}
 *         supporting={<ListSupportingText>2 unread messages</ListSupportingText>}
 *     />
 * </ListBox>
 * ```
 */
export const ListBox = <T extends object>({
    alignY = "center",
    selectionIndicator,
    ...props
}: ListBoxProps<T>) => {
    return (
        <Provider
            values={[
                [ListBoxConfigContext, { selectionIndicator }],
                // in case the list box is in an item of a grid list
                [GridListBoxContext, false],
            ]}
        >
            <AriaListBox
                {...props}
                className={composeRenderProps(props.className, (className) =>
                    clsx(listBoxStyle, listBoxAlignYStyle(alignY), className)
                )}
            />
        </Provider>
    );
};
