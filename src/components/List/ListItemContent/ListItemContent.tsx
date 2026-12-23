import clsx from "clsx";
import { Check } from "lucide-react";
import { TextContext } from "react-aria-components";
import { Splash, type SplashState } from "@/components/Splash";
import {
    type ListItemBaseProps,
    listeItemContentStyle,
    listItemLeadingStyle,
    listItemSplashStyle,
    listItemTrailingStyle,
    useListBoxConfig,
} from "../core";
import { ListIcon } from "../ListIcon";

/**
 * Props for the {@link ListItemContent} component.
 */
export interface ListItemContentProps extends ListItemBaseProps {
    isSelected: boolean;
    /** The ripple of the last press. */
    splashInfo: SplashState | null;
    /** Id of the element with the overline, for the item to be described by. */
    overlineId?: string;
    /** Id of the element with the trailing content, for the item to be described by. */
    trailingId?: string;
}

/**
 * Without this, React Aria gives every text without a slot the id of the label, and the
 * item is named by the first of them.
 */
const NO_TEXT_PROPS = {};

/**
 * What `ListItem` and `GridListItem` show in the item.
 */
export const ListItemContent: React.FC<ListItemContentProps> = ({
    isSelected,
    splashInfo,
    leading,
    overline,
    label,
    supporting,
    trailing,
    selectionIndicator,
    overlineId,
    trailingId,
}) => {
    const { selectionIndicator: listSelectionIndicator } = useListBoxConfig();
    const checkmark =
        isSelected && (selectionIndicator ?? listSelectionIndicator);

    const leadingContent =
        checkmark === "leading" ? <ListIcon icon={Check} /> : leading;

    const hasTrailing = (trailing?.length ?? 0) > 0;
    const trailingContent =
        checkmark === "trailing" ? (
            <ListIcon icon={Check} />
        ) : (
            hasTrailing && trailing
        );

    return (
        <>
            {splashInfo && (
                <span className={clsx(listItemSplashStyle)}>
                    <Splash {...splashInfo} />
                </span>
            )}

            {leadingContent && (
                <div className={clsx(listItemLeadingStyle)}>
                    {leadingContent}
                </div>
            )}

            <div className={clsx(listeItemContentStyle)}>
                {overline && (
                    <TextContext value={NO_TEXT_PROPS}>
                        {overlineId ? (
                            <div
                                id={overlineId}
                                className={clsx(listeItemContentStyle)}
                            >
                                {overline}
                            </div>
                        ) : (
                            overline
                        )}
                    </TextContext>
                )}
                {label}
                {supporting}
            </div>

            {trailingContent && (
                <div id={trailingId} className={clsx(listItemTrailingStyle)}>
                    <TextContext value={NO_TEXT_PROPS}>
                        {trailingContent}
                    </TextContext>
                </div>
            )}
        </>
    );
};
