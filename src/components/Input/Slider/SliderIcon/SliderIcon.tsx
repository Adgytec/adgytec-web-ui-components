import clsx from "clsx";
import { useRef } from "react";
import { Transition } from "react-transition-group";
import { Icon } from "@/components/Icon";
import styles from "./sliderIcon.module.css";
import type { SliderIconProps } from "./types";

/**
 * Animated icon component rendered within a slider track or attached to a slider thumb.
 *
 * Utilizes `react-transition-group`'s `Transition` to handle smooth enter/exit scale animations
 * as the icon moves between track and thumb positions depending on thumb progression and available space.
 * Respects `prefers-reduced-motion` settings by disabling CSS scale transitions.
 *
 * Used internally by [`Slider`](src/components/Input/Slider/Slider/Slider.tsx).
 *
 * @example
 * ```tsx
 * <SliderIcon
 *     icon={Volume2}
 *     size={24}
 *     isDisabled={false}
 *     sliderOrientation="horizontal"
 *     isVisible={true}
 * />
 * ```
 */
export const SliderIcon: React.FC<SliderIconProps> = ({
    icon,
    size,
    isDisabled,
    sliderOrientation,
    thumbIcon,
    isVisible,
}) => {
    const ref = useRef(null);

    return (
        <Transition
            nodeRef={ref}
            timeout={{
                enter: 0,
                exit: 150,
            }}
            mountOnEnter
            unmountOnExit
            in={isVisible}
        >
            {(state) => (
                <Icon
                    ref={ref}
                    icon={icon}
                    size={size}
                    className={clsx(
                        styles["icon"],
                        thumbIcon && styles["thumb-icon"]
                    )}
                    data-disabled={isDisabled || undefined}
                    data-orientation={sliderOrientation}
                    data-state={state}
                />
            )}
        </Transition>
    );
};
