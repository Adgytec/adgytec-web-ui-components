import { useLayoutEffect, useRef, useState } from "react";

/**
 * Dimensions (width and height in pixels) of an observed DOM element.
 */
export interface Size {
    /**
     * Measured width of the element in pixels.
     */
    width: number;
    /**
     * Measured height of the element in pixels.
     */
    height: number;
}

const ZERO: Size = { width: 0, height: 0 };

/**
 * Hook that tracks the content width and height, without padding, of a container element via `ResizeObserver`.
 *
 * Automatically measures initial dimensions upon mounting using `useLayoutEffect`, and subsequently
 * monitors dimension changes with a `ResizeObserver`. Re-renders are skipped if neither dimension changed.
 *
 * @template T - The HTML element type of the container (defaults to `HTMLDivElement`).
 * @returns An object containing:
 * - `ref`: A React ref to attach to the target DOM element.
 * - `width`: The measured width in pixels (`0` before first measurement).
 * - `height`: The measured height in pixels (`0` before first measurement).
 *
 * @example
 * ```tsx
 * import { useSize } from "@adgytec/web-ui-components";
 *
 * function ResponsiveWidget() {
 *     const { ref, width, height } = useSize();
 *
 *     return (
 *         <div ref={ref} style={{ width: "100%", height: "100%" }}>
 *             Container dimensions: {width}px x {height}px
 *         </div>
 *     );
 * }
 * ```
 */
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

        // without the padding, as the observer reports it
        const style = getComputedStyle(el);
        update(
            el.clientWidth -
                Number.parseFloat(style.paddingLeft) -
                Number.parseFloat(style.paddingRight),
            el.clientHeight -
                Number.parseFloat(style.paddingTop) -
                Number.parseFloat(style.paddingBottom)
        );

        const ro = new ResizeObserver(([entry]) =>
            update(entry.contentRect.width, entry.contentRect.height)
        );
        ro.observe(el);
        return () => ro.disconnect();
    }, []);

    return { ref, ...size };
}

/**
 * Hook that tracks the rendered client width of a container element via `ResizeObserver`.
 *
 * Convenience wrapper around {@link useSize} that returns only `ref` and `width`.
 *
 * @template T - The HTML element type of the container (defaults to `HTMLDivElement`).
 * @returns An object containing:
 * - `ref`: A React ref to attach to the target DOM element.
 * - `width`: The measured width in pixels (`0` before first measurement).
 *
 * @example
 * ```tsx
 * import { SineLinear } from "@adgytec/web-ui-components";
 * import { useWidth } from "@adgytec/web-ui-components";
 *
 * function ResponsiveWave() {
 *     const { ref, width } = useWidth();
 *
 *     return (
 *         <div ref={ref} style={{ width: "100%" }}>
 *             {width > 0 && <SineLinear width={width} />}
 *         </div>
 *     );
 * }
 * ```
 */
export function useWidth<T extends HTMLElement = HTMLDivElement>() {
    const { ref, width } = useSize<T>();
    return { ref, width };
}

/**
 * Hook that tracks the rendered client height of a container element via `ResizeObserver`.
 *
 * Convenience wrapper around {@link useSize} that returns only `ref` and `height`.
 *
 * @template T - The HTML element type of the container (defaults to `HTMLDivElement`).
 * @returns An object containing:
 * - `ref`: A React ref to attach to the target DOM element.
 * - `height`: The measured height in pixels (`0` before first measurement).
 *
 * @example
 * ```tsx
 * import { useHeight } from "@adgytec/web-ui-components";
 *
 * function ResponsiveColumn() {
 *     const { ref, height } = useHeight();
 *
 *     return (
 *         <div ref={ref} style={{ height: "100%" }}>
 *             Height: {height}px
 *         </div>
 *     );
 * }
 * ```
 */
export function useHeight<T extends HTMLElement = HTMLDivElement>() {
    const { ref, height } = useSize<T>();
    return { ref, height };
}
