# Slider

## Configurable CSS Tokens

| Token                                   | Default Value                                | Description                                                                                              |
| --------------------------------------- | -------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `--md-slider-active-track-color`        | `var(--md-sys-color-primary)`                | Color of the active portion of the track.                                                                |
| `--md-slider-inactive-track-color`      | `var(--md-sys-color-secondary-container)`    | Color of the inactive portion of the track.                                                              |
| `--md-slider-thumb-color`               | `--md-slider-active-track-color`             | Color of the slider thumb.                                                                               |
| `--md-slider-active-stop-color`         | `var(--md-sys-color-on-primary)`             | Color of the step indicators on the active track.                                                        |
| `--md-slider-inactive-stop-color`       | `var(--md-sys-color-on-secondary-container)` | Color of the step indicators on the inactive track.                                                      |
| `--md-slider-icon-color`                | `var(--md-sys-color-on-primary)`             | Color of the inset icon when displayed within the active track.                                          |
| `--md-slider-inactive-track-icon-color` | `var(--md-sys-color-on-secondary-container)` | Color of the inset icon when attached to the thumb handle (near minimum value or on the inactive track). |
| `--md-slider-output-background`         | `var(--md-sys-color-inverse-surface)`        | Background color of the value tooltip/output.                                                            |
| `--md-slider-output-color`              | `var(--md-sys-color-inverse-on-surface)`     | Text color of the value tooltip/output.                                                                  |

The `Slider` component allows users to make selections from a range of values. It implements [Material 3 Sliders](https://m3.material.io/components/sliders/overview) and supports single, range, and centered selection, custom steps, and icons.

## Components

- `Slider`: For selecting a single value.
- `RangeSlider`: For selecting a range of values (start and end).
- `CenteredSlider`: For selecting a single value relative to an anchor/center point.

## Props

All components extend [React Aria Components Slider](https://react-spectrum.adobe.com/react-aria/Slider.html).

### Common Props

| Prop                 | Type                                                               | Default   | Description                                                                                                                                                                                                                           |
| -------------------- | ------------------------------------------------------------------ | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`              | `ReactNode`                                                        | —         | The label for the slider.                                                                                                                                                                                                             |
| `size`               | `"extra-small" \| "small" \| "medium" \| "large" \| "extra-large"` | `"small"` | The thickness of the track and size of the thumb.                                                                                                                                                                                     |
| `showInBetweenSteps` | `boolean`                                                          | `true`    | Whether to display indicators for each step.                                                                                                                                                                                          |
| `maxStops`           | `number`                                                           | `11`      | Maximum number of step indicators. With more steps, only the first and last are shown.                                                                                                                                                |
| `outputRenderer`     | `OutputRenderer`                                                   | —         | Custom content of the value bubble: a render function `({ state, thumbIndex }) => ReactNode`, a `ReactNode`, or `null` to hide it. Text is put in the bubble. An element is rendered as it is, so wrap its content in `SliderOutput`. |
| `getValueText`       | `(value: number, thumbIndex: number) => string`                    | —         | Text of a value, shown in the bubble and read by screen readers. Without it, `formatOptions` applies.                                                                                                                                 |

### `Slider` Specific Props

| Prop           | Type         | Description                                                                                                                                                                                                                                |
| -------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `name`         | `string`     | Name of the value in a form.                                                                                                                                                                                                               |
| `thumbLabel`   | `string`     | Accessibility label for the thumb.                                                                                                                                                                                                         |
| `insetIcon`    | `LucideIcon` | An icon displayed within the track (supports `medium`, `large`, and `extra-large` sizes). Dynamically transitions to the thumb handle when space is constrained. Automatically hidden if track dimension < `minSizeForIcon` (72px / 88px). |
| `minInsetIcon` | `LucideIcon` | An alternative icon displayed when the slider is at its minimum value (e.g. a muted icon for a volume control). Automatically hidden if track dimension < `minSizeForIcon` (72px / 88px).                                                  |

### `RangeSlider` Specific Props

| Prop          | Type               | Description                                                                                                                                    |
| ------------- | ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `thumbLabels` | `[string, string]` | Accessibility labels for the start and end thumbs, read with the label of the slider. Defaults to `["Start", "End"]`, so pass translated ones. |
| `startName`   | `string`           | Name of the start value in a form.                                                                                                             |
| `endName`     | `string`           | Name of the end value in a form.                                                                                                               |

### `CenteredSlider` Specific Props

| Prop         | Type     | Description                        |
| ------------ | -------- | ---------------------------------- |
| `thumbLabel` | `string` | Accessibility label for the thumb. |
| `name`       | `string` | Name of the value in a form.       |

## Layout & Sizing

Sliders occupy 100% of their container's inline width (`inline-size: 100%`) by default. To maintain drag usability and prevent tracks from collapsing within flex or grid layouts, the track enforces a minimum dimension of `48px` (`var(--md-sys-layout-space-48)`):
- **Horizontal**: `min-inline-size: var(--md-sys-layout-space-48)` (48px)
- **Vertical**: `min-block-size: var(--md-sys-layout-space-48)` (48px)

## Adaptive Inset Icons

For `medium`, `large`, and `extra-large` sizes, `Slider` supports inset icons that adaptively transition between track and thumb positions based on available space:

- **Active Track Icon**: When the thumb is dragged sufficiently far along the track (past the dynamically computed safe threshold based on track dimensions and icon size), the icon renders directly inside the active portion of the track and uses `--md-slider-icon-color`.
- **Thumb Attachment**: When the thumb is near the minimum boundary and track space is constrained, the icon smoothly transitions via scale animation to attach adjacent to the thumb handle, colored with `--md-slider-inactive-track-icon-color`.
- **Minimum Value Swapping**: When the thumb reaches its minimum value (`0%`), `minInsetIcon` (if provided) is displayed in place of `insetIcon`.
- **Minimum Dimension Guard (`minSizeForIcon`)**: Inset icons require sufficient track length to prevent visual crowding, collisions with the thumb, or sticking to track edges. Icons are only rendered if the track dimension (inline width for horizontal sliders, block height for vertical sliders) is at least `minSizeForIcon = 2 * (iconSize + trackGap / 2) + trackGap / 2` — which evaluates to `72px` for `medium`/`large` sizes and `88px` for `extra-large` sizes (incorporating a `trackGap / 2` offset to keep icons clear of the track edges). Tracks smaller than this dimension automatically suppress inset icons.
- **Reduced Motion**: Transition animations automatically disable when `prefers-reduced-motion` is detected.

## Usage

### Single Slider

```tsx
import { Slider } from "@adgytec/web-ui-components";
import { Volume1, Volume2 } from "lucide-react";

<Slider
    label="Volume"
    minValue={0}
    maxValue={100}
    defaultValue={50}
    size="medium"
    insetIcon={Volume2}
    minInsetIcon={Volume1}
/>;
```

### Range Slider

```tsx
import { RangeSlider } from "@adgytec/web-ui-components";

<RangeSlider
    label="Price Range"
    minValue={0}
    maxValue={1000}
    defaultValue={[200, 800]}
    step={10}
    showInBetweenSteps
    maxStops={20}
/>;
```

### Centered Slider

```tsx
import { CenteredSlider } from "@adgytec/web-ui-components";

<CenteredSlider
    label="Balance"
    minValue={-50}
    maxValue={50}
    defaultValue={0}
    step={5}
    showInBetweenSteps
/>;
```

### Disabling the Output Bubble

Pass `outputRenderer={null}` to suppress the floating value bubble:

```tsx
import { Slider } from "@adgytec/web-ui-components";

<Slider label="Volume" defaultValue={50} outputRenderer={null} />;
```

### Custom Value Text

Pass `getValueText` to say something other than a formatted number. It is shown in the bubble and read by screen readers:

```tsx
import { Slider } from "@adgytec/web-ui-components";

<Slider
    label="Volume"
    defaultValue={50}
    getValueText={(value) => (value < 50 ? "Quiet" : "Loud")}
/>;
```

To change only what the bubble shows, use `outputRenderer`. Screen readers still get the text of `getValueText` or `formatOptions`:

```tsx
<Slider
    label="Volume"
    defaultValue={50}
    outputRenderer={({ state, thumbIndex }) => `${state.values[thumbIndex]} dB`}
/>;
```


Generated by Gemini
