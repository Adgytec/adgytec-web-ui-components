import { clsx } from "clsx";
import { Search, X } from "lucide-react";
import { useObjectRef } from "react-aria";
import {
    SearchField as AriaSearchField,
    composeRenderProps,
    Input,
} from "react-aria-components";
import { IconButton } from "@/components/Button";
import { Icon } from "@/components/Icon";
import { typography } from "@/utils";
import { focusOnPointerDown } from "../Field";
import styles from "./searchField.module.css";
import type { SearchFieldProps } from "./types";

/**
 * A search input field providing a leading search icon and automatic clear button.
 *
 * Implements accessible search interactions based on React Aria's `SearchField`,
 * clearing text via keyboard (`Escape`) or the integrated clear button.
 *
 * @example
 * ```tsx
 * import { SearchField } from '@adgytec/web-ui-components';
 *
 * <SearchField
 *     placeholder="Search documents..."
 *     onSubmit={(query) => console.log('Searching for:', query)}
 * />
 * ```
 */
export const SearchField: React.FC<SearchFieldProps> = ({
    placeholder = "Search",
    inputRef,
    ...props
}) => {
    const ref = useObjectRef(inputRef);

    return (
        <AriaSearchField
            // there is no visible label
            aria-label={props["aria-labelledby"] ? undefined : placeholder}
            onPointerDown={focusOnPointerDown(ref)}
            {...props}
            className={composeRenderProps(props.className, (className) =>
                clsx(styles["search-field"], className)
            )}
        >
            {({ isEmpty }) => (
                <>
                    <Icon icon={Search} size={24} data-search-icon />

                    <Input
                        ref={ref}
                        className={clsx(styles["input"], typography.bodyLarge)}
                        placeholder={placeholder}
                    />

                    {!isEmpty && (
                        <IconButton
                            icon={X}
                            size="small"
                            width="default"
                            color="standard"
                        />
                    )}
                </>
            )}
        </AriaSearchField>
    );
};
