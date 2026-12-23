import clsx from "clsx";
import { ComboBoxValue, TagGroup, TagList } from "react-aria-components";
import { Tag } from "@/components/Tag";
import { typography } from "@/utils";
import styles from "./comboBox.module.css";

/**
 * Props for the {@link ComboBoxTags} component.
 */
export interface ComboBoxTagsProps {
    /** Accessible label of the list of tags. */
    label: string;
    isDisabled?: boolean;
    isReadOnly?: boolean;
}

/**
 * The selected items of a {@link ComboBox} as tags, which can be removed unless the combo
 * box is disabled or read-only.
 */
export const ComboBoxTags = <T extends object>({
    label,
    isDisabled,
    isReadOnly,
}: ComboBoxTagsProps) => {
    return (
        <ComboBoxValue<T>
            className={clsx(styles["selected-value"], typography.bodyLarge)}
        >
            {({ state }) => {
                const removeItems = (keys: Set<React.Key>) => {
                    if (!Array.isArray(state.value)) return;
                    state.setValue(state.value.filter((key) => !keys.has(key)));
                };

                return (
                    <TagGroup
                        aria-label={label}
                        onRemove={
                            isDisabled || isReadOnly ? undefined : removeItems
                        }
                    >
                        <TagList
                            items={state.selectedItems}
                            dependencies={[isDisabled]}
                            className={clsx(styles["tag-list"])}
                        >
                            {(item) => (
                                <Tag
                                    id={item.key}
                                    label={item.textValue}
                                    isDisabled={isDisabled}
                                />
                            )}
                        </TagList>
                    </TagGroup>
                );
            }}
        </ComboBoxValue>
    );
};
