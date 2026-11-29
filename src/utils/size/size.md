# Size Utilities

The size utilities provide React hooks for measuring and tracking DOM element dimensions using `ResizeObserver`. They are used throughout the library for responsive components, mathematical SVG generators (such as [Wave](../../components/Wave/wave.md)), and progress indicators (such as [Slider](../../components/Input/Slider/slider.md) and [ProgressSlider](../../components/ProgressSlider/progress-slider.md)).

Each hook measures initial dimensions synchronously in a layout effect (`useLayoutEffect`) to avoid layout flicker, and subsequently observes element resizes, skipping state updates when dimensions have not changed.

---

## Hooks

### `useSize<T>()`

Tracks both the rendered client width and height of a container element.

#### Type Parameters

- `T`: The HTML element type to observe (defaults to `HTMLDivElement`).

#### Returns

| Property | Type                 | Description                                                              |
| -------- | -------------------- | ------------------------------------------------------------------------ |
| `ref`    | `React.RefObject<T>` | React ref to attach to the target DOM element.                           |
| `width`  | `number`             | Measured width of the element in pixels (`0` before first measurement).  |
| `height` | `number`             | Measured height of the element in pixels (`0` before first measurement). |

#### Usage

```tsx
import { useSize } from "@adgytec/web-ui-components";

export function ResponsiveContainer() {
    const { ref, width, height } = useSize();

    return (
        <div ref={ref} style={{ width: "100%", height: "100%" }}>
            Size: {width}px × {height}px
        </div>
    );
}
```

---

### `useWidth<T>()`

Convenience hook that tracks only the rendered client width of a container element.

#### Type Parameters

- `T`: The HTML element type to observe (defaults to `HTMLDivElement`).

#### Returns

| Property | Type                 | Description                                                             |
| -------- | -------------------- | ----------------------------------------------------------------------- |
| `ref`    | `React.RefObject<T>` | React ref to attach to the target DOM element.                          |
| `width`  | `number`             | Measured width of the element in pixels (`0` before first measurement). |

#### Usage

```tsx
import { SineLinear, useWidth } from "@adgytec/web-ui-components";

export function ResponsiveWave() {
    const { ref, width } = useWidth();

    return (
        <div ref={ref} style={{ width: "100%" }}>
            {width > 0 && <SineLinear width={width} />}
        </div>
    );
}
```

---

### `useHeight<T>()`

Convenience hook that tracks only the rendered client height of a container element.

#### Type Parameters

- `T`: The HTML element type to observe (defaults to `HTMLDivElement`).

#### Returns

| Property | Type                 | Description                                                              |
| -------- | -------------------- | ------------------------------------------------------------------------ |
| `ref`    | `React.RefObject<T>` | React ref to attach to the target DOM element.                           |
| `height` | `number`             | Measured height of the element in pixels (`0` before first measurement). |

#### Usage

```tsx
import { useHeight } from "@adgytec/web-ui-components";

export function ResponsiveColumn() {
    const { ref, height } = useHeight();

    return (
        <div ref={ref} style={{ height: "100%" }}>
            Height: {height}px
        </div>
    );
}
```

---

## Types

### `Size`

```ts
export interface Size {
    /** Measured width of the element in pixels. */
    width: number;
    /** Measured height of the element in pixels. */
    height: number;
}
```
