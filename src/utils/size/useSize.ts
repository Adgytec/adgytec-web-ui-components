import { useLayoutEffect, useRef, useState } from "react";

interface Size {
    width: number;
    height: number;
}

const ZERO: Size = { width: 0, height: 0 };

export function useSize<T extends HTMLElement = HTMLDivElement>() {
    const ref = useRef<T>(null);
    const [size, setSize] = useState<Size>(ZERO);

    useLayoutEffect(() => {
        const el = ref.current;
        if (!el) return;

        // returning prev when nothing changed makes React skip the render
        const update = (width: number, height: number) =>
            setSize((prev) =>
                prev.width === width && prev.height === height
                    ? prev
                    : { width, height }
            );

        update(el.clientWidth, el.clientHeight);

        const ro = new ResizeObserver(([entry]) =>
            update(entry.contentRect.width, entry.contentRect.height)
        );
        ro.observe(el);
        return () => ro.disconnect();
    }, []);

    return { ref, ...size };
}

export function useWidth<T extends HTMLElement = HTMLDivElement>() {
    const { ref, width } = useSize<T>();
    return { ref, width };
}

export function useHeight<T extends HTMLElement = HTMLDivElement>() {
    const { ref, height } = useSize<T>();
    return { ref, height };
}
