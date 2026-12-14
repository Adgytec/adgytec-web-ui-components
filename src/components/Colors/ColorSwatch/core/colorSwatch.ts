import styles from "./colorSwatch.module.css";
import type { ColorSwatchShape } from "./shape";
import type { ColorSwatchSize } from "./size";

export const colorSwatchShapeStyle = (shape: ColorSwatchShape) => styles[shape];

export const colorSwatchSizeStyle = (size: ColorSwatchSize) => styles[size];

export const colorSwatchStyle = styles["swatch"];

export const colorSwatchCoreStyle = styles["swatch-core"];

export const ColorSwatchIconSize: Record<ColorSwatchSize, number> = {
    "extra-small": 12,
    small: 16,
    medium: 18,
    large: 24,
    "extra-large": 24,
} as const;
