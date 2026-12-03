# Toolbar

## Configurable CSS Tokens

| Token                                            | Default (Standard)                           | Default (Vibrant)                          | Description                                             |
| ------------------------------------------------ | -------------------------------------------- | ------------------------------------------ | ------------------------------------------------------- |
| `--md-toolbar-background`                        | `var(--md-sys-color-surface-container)`      | `var(--md-sys-color-primary-container)`    | Background color of toolbar segments.                   |
| `--md-toolbar-button-background`                 | `var(--md-sys-color-surface-container)`      | `var(--md-sys-color-primary-container)`    | Background color for buttons within the toolbar.        |
| `--md-toolbar-toggle-button-background`          | `var(--md-sys-color-surface-container)`      | `var(--md-sys-color-primary-container)`    | Background color for toggle buttons within the toolbar. |
| `--md-toolbar-toggle-button-selected-background` | `var(--md-sys-color-secondary-container)`    | `var(--md-sys-color-surface-container)`    | Background color for selected toggle buttons.           |
| `--md-toolbar-button-color`                      | `var(--md-sys-color-on-surface-variant)`     | `var(--md-sys-color-on-primary-container)` | Text/icon color for buttons within the toolbar.         |
| `--md-toolbar-toggle-button-color`               | `var(--md-sys-color-on-surface-variant)`     | `var(--md-sys-color-on-primary-container)` | Text/icon color for toggle buttons within the toolbar.  |
| `--md-toolbar-toggle-button-selected-color`      | `var(--md-sys-color-on-secondary-container)` | `var(--md-sys-color-on-surface)`           | Text/icon color for selected toggle buttons.            |

The `Toolbar` module provides a segmented container system for related actions—such as buttons, toggle buttons, and dividers—following Material 3 design patterns for layout, elevation, and color.

### Components

- `Toolbar`: Root container extending React Aria Components `Toolbar`. Manages arrow-key navigation, orientation (`"horizontal"` / `"vertical"`), color scheme, variant, and dynamically scales `--md-sys-shape-corner-radius-full` to half the toolbar's cross-axis dimension so outer end-caps form crisp pill corners.
- `ToolbarGroup`: Segment wrapper extending React Aria Components `Group` for general action buttons, standalone toggle buttons, and dividers.
- `ToolbarToggleButtonGroup`: Segment wrapper extending React Aria Components `ToggleButtonGroup` for selectable toggle button sets.

Each `ToolbarGroup` and `ToolbarToggleButtonGroup` renders as a visual segment with surface background, internal padding, `extra-small` inner corner radii, pill outer corners on the first and last segments, and elevation shadow when `variant="floating"`.

---

## Props

### `Toolbar`

Extends [React Aria Components Toolbar](https://react-spectrum.adobe.com/react-aria/Toolbar.html) and accepts all of its props (`orientation`, `aria-label`, `ref`, `style`, `className`, etc.).

| Prop      | Type                      | Default      | Description                                                                        |
| --------- | ------------------------- | ------------ | ---------------------------------------------------------------------------------- |
| `variant` | `"docked" \| "floating"`  | `"docked"`   | Visual variant of the toolbar. `"floating"` adds elevation shadow to its segments. |
| `color`   | `"standard" \| "vibrant"` | `"standard"` | Color scheme applied to the toolbar and its child actions.                         |

### `ToolbarGroup`

Extends [React Aria Components Group](https://react-spectrum.adobe.com/react-aria/Group.html) and accepts all of its props.

### `ToolbarToggleButtonGroup`

Extends [React Aria Components ToggleButtonGroup](https://react-spectrum.adobe.com/react-aria/ToggleButtonGroup.html) and accepts all of its props (`selectionMode`, `selectedKeys`, `onSelectionChange`, etc.).

---

## Usage

### Single Segment

```tsx
import { IconButton, Toolbar, ToolbarGroup } from "@adgytec/web-ui-components";
import { Bold, Italic, Underline } from "lucide-react";

<Toolbar aria-label="Text formatting">
    <ToolbarGroup>
        <IconButton icon={Bold} aria-label="Bold" />
        <IconButton icon={Italic} aria-label="Italic" />
        <IconButton icon={Underline} aria-label="Underline" />
    </ToolbarGroup>
</Toolbar>;
```

### Multi-Segment Floating Toolbar

```tsx
import {
    Divider,
    IconButton,
    ToggleIconButton,
    Toolbar,
    ToolbarGroup,
    ToolbarToggleButtonGroup,
} from "@adgytec/web-ui-components";
import { AlignCenter, AlignLeft, AlignRight, Bold, Italic } from "lucide-react";

<Toolbar aria-label="Editor actions" variant="floating" color="vibrant">
    <ToolbarToggleButtonGroup selectionMode="single" aria-label="Alignment">
        <ToggleIconButton id="left" icon={AlignLeft} aria-label="Align left" />
        <ToggleIconButton
            id="center"
            icon={AlignCenter}
            aria-label="Align center"
        />
        <ToggleIconButton
            id="right"
            icon={AlignRight}
            aria-label="Align right"
        />
    </ToolbarToggleButtonGroup>

    <ToolbarGroup aria-label="Formatting">
        <IconButton icon={Bold} aria-label="Bold" />
        <Divider orientation="vertical" />
        <IconButton icon={Italic} aria-label="Italic" />
    </ToolbarGroup>
</Toolbar>;
```

### Vertical Orientation

```tsx
import { IconButton, Toolbar, ToolbarGroup } from "@adgytec/web-ui-components";
import { Copy, Scissors, Clipboard } from "lucide-react";

<Toolbar aria-label="Clipboard" orientation="vertical" variant="floating">
    <ToolbarGroup>
        <IconButton icon={Scissors} aria-label="Cut" />
        <IconButton icon={Copy} aria-label="Copy" />
        <IconButton icon={Clipboard} aria-label="Paste" />
    </ToolbarGroup>
</Toolbar>;
```

Generated by Gemini
