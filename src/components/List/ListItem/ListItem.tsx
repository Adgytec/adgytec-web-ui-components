import { clsx } from "clsx";
import { useId } from "react-aria";
import {
    CheckboxFieldContext,
    composeRenderProps,
    DEFAULT_SLOT,
    ListBoxItem,
} from "react-aria-components";
import { useSplash } from "@/components/Splash";
import { getAriaCurrent, getNodeText, listItemStyle } from "../core";
import { ListItemContent } from "../ListItemContent";
import type { ListItemProps } from "./types";

/**
 * Material Design 3 interactive list item component.
 *
 * Supports structured slot composition (`leading`, `overline`, `label`, `supporting`, `trailing`),
 * dynamic corner radius morphing on hover/focus/selection, touch ripple splash feedback,
 * contextual checkmark replacement on selection (`selectionIndicator`),
 * and automatic synchronization with nested selection controls (`Checkbox` with `slot="selection"`).
 *
 * Built on React Aria Components' `ListBoxItem` for use inside a [`ListBox`](src/components/List/ListBox/ListBox.tsx).
 * When used inside a `Virtualizer`, pass `data-list-first` on the first item and `data-list-last` on the last item to preserve rounded list bounds.
 * Pass `data-current` to the item whose content is open, for example in a pane, to make it look selected
 * and to set `aria-current`.
 * For lists with nested interactive elements (such as buttons or switches) and two-dimensional keyboard navigation,
 * see [`GridListItem`](src/components/List/GridListItem/GridListItem.tsx) within a [`GridListBox`](src/components/List/GridListBox/GridListBox.tsx).
 *
 * @example
 * ```tsx
 * import {
 *     ListItem,
 *     ListIcon,
 *     ListLabelText,
 *     ListSupportingText,
 *     ListAction,
 * } from "@adgytec/web-ui-components";
 * import { Star, Trash2 } from "lucide-react";
 *
 * <ListItem
 *     id="starred-email"
 *     leading={<ListIcon icon={Star} />}
 *     label={<ListLabelText>Project Roadmap</ListLabelText>}
 *     supporting={<ListSupportingText>Updated yesterday by Alex</ListSupportingText>}
 *     trailing={[
 *         <ListAction
 *             key="delete"
 *             icon={Trash2}
 *             aria-label="Delete item"
 *             onPress={() => handleDelete()}
 *         />,
 *     ]}
 * />
 * ```
 */
export const ListItem: React.FC<ListItemProps> = ({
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

    // screen readers don't look inside an option, so what is around the label has to
    // describe it
    const overlineId = useId();
    const trailingId = useId();
    const describedBy = (descriptionId: string | undefined) =>
        [overline && overlineId, descriptionId, trailing?.length && trailingId]
            .filter(Boolean)
            .join(" ") || undefined;

    return (
        <ListBoxItem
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
                    "aria-describedby": describedBy(
                        domProps["aria-describedby"]
                    ),
                    "aria-current": getAriaCurrent(domProps),
                } as typeof domProps;

                if (render) return render(itemProps, renderProps);

                return props.href ? (
                    <a {...(itemProps as React.ComponentProps<"a">)} />
                ) : (
                    <div {...(itemProps as React.ComponentProps<"div">)} />
                );
            }}
        >
            {({ isSelected, isDisabled, selectionMode }) => (
                <CheckboxFieldContext
                    value={{
                        slots: {
                            [DEFAULT_SLOT]: {},
                            selection: {
                                isSelected,
                                isDisabled:
                                    isDisabled || selectionMode === "none",
                                isReadOnly: true,
                            },
                        },
                    }}
                >
                    <ListItemContent
                        isSelected={isSelected}
                        splashInfo={splashInfo}
                        leading={leading}
                        overline={overline}
                        label={label}
                        supporting={supporting}
                        trailing={trailing}
                        selectionIndicator={selectionIndicator}
                        overlineId={overlineId}
                        trailingId={trailingId}
                    />
                </CheckboxFieldContext>
            )}
        </ListBoxItem>
    );
};
