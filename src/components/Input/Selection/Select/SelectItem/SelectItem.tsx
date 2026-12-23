import clsx from "clsx";
import {
    composeRenderProps,
    ListBoxItem,
    TextContext,
} from "react-aria-components";
import {
    MenuItemContent,
    MenuItemStyles,
    menuItemBaseColor,
} from "@/components/Menu";
import { Splash } from "@/components/Splash/Splash";
import { useSplash } from "@/components/Splash/useSplash";
import type { SelectItemProps } from "./types";

/**
 * Keeps the label and supporting text from naming and describing the option, so that all
 * of its content is the name. An option can't be described by its trailing text, which
 * would be left out otherwise.
 */
const unlinkedText = { slots: { label: {}, description: {} } };

/**
 * An individual option item within a {@link SelectList}.
 *
 * Implements Material Design 3 selection list item styling, featuring automatic checkmark
 * display upon selection, optional leading and trailing icons, and multi-line supporting text.
 *
 * @example
 * ```tsx
 * import { SelectItem } from '@adgytec/web-ui-components';
 * import { User } from 'lucide-react';
 *
 * <SelectItem
 *     id="user-1"
 *     label="Alex Smith"
 *     supportingText="Administrator"
 *     leadingIcon={User}
 * />
 * ```
 */
export const SelectItem: React.FC<SelectItemProps> = ({
    leadingIcon,
    label,
    supportingText,
    trailingText,
    trailingIcon,
    onPress,
    textValue = label,
    ...props
}) => {
    const { splashInfo, handlePress } = useSplash(onPress);

    return (
        <ListBoxItem
            {...props}
            className={composeRenderProps(props.className, (className) =>
                clsx(menuItemBaseColor, MenuItemStyles, className)
            )}
            textValue={textValue}
            onPress={handlePress}
            data-multi-line={supportingText ? true : undefined}
        >
            {({ isSelected }) => {
                const content = (
                    <MenuItemContent
                        isSelected={isSelected}
                        leadingIcon={leadingIcon}
                        label={label}
                        supportingText={supportingText}
                        trailingText={trailingText}
                        trailingIcon={trailingIcon}
                    />
                );

                return (
                    <>
                        {splashInfo && <Splash {...splashInfo} />}

                        {trailingText ? (
                            <TextContext value={unlinkedText}>
                                {content}
                            </TextContext>
                        ) : (
                            content
                        )}
                    </>
                );
            }}
        </ListBoxItem>
    );
};
