import clsx from "clsx";
import { useRef } from "react";
import { Transition } from "react-transition-group";
import { Icon } from "@/components/Icon";
import styles from "./sliderIcon.module.css";
import type { SliderIconProps } from "./types";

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
                    data-disabeld={isDisabled || undefined}
                    data-orientation={sliderOrientation}
                    data-state={state}
                />
            )}
        </Transition>
    );
};
