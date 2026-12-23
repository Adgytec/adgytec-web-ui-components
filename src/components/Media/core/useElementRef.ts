import { type RefObject, useState } from "react";

/**
 * A ref that also re-renders with the element it points at, so effects can follow the
 * element when it is replaced or mounted later. It stays a ref object, which code that
 * reads `ref.current` relies on.
 *
 * @returns The ref, and the element it points at.
 */
export function useElementRef<T extends Element>(): [
    RefObject<T | null>,
    T | null,
] {
    const [element, setElement] = useState<T | null>(null);
    const [ref] = useState<RefObject<T | null>>(() => {
        let current: T | null = null;
        return {
            get current() {
                return current;
            },
            set current(value) {
                current = value;
                setElement(value);
            },
        };
    });

    return [ref, element];
}
