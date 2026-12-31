/**
 * The `aria-current` of an item with `data-current`, so that screen readers can tell as
 * well which item is open. React Aria leaves it out when it is passed as a prop.
 *
 * @param domProps - The props of the element of the item.
 */
export const getAriaCurrent = (domProps: object): true | undefined =>
    "data-current" in domProps && domProps["data-current"] !== undefined
        ? true
        : undefined;
