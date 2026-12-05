import { useEffect, useRef, useState } from "react";

// eases toward `target` with exponential smoothing; rate is 1/s (higher = snappier)
// rate <= 0, or reduced motion, returns the target directly with no animation loop
export function useSmoothed(target: number, rate: number) {
    const reduce =
        typeof window !== "undefined" &&
        matchMedia("(prefers-reduced-motion: reduce)").matches;
    const enabled = rate > 0 && !reduce;

    const [value, setValue] = useState(target);
    const current = useRef(target);
    const goal = useRef(target);
    goal.current = target;

    useEffect(() => {
        if (!enabled) {
            current.current = target;
            return;
        }

        let raf = 0;
        let last = performance.now();
        const tick = (now: number) => {
            const dt = Math.min(0.05, (now - last) / 1000);
            last = now;
            current.current +=
                (goal.current - current.current) * (1 - Math.exp(-dt * rate));

            if (Math.abs(goal.current - current.current) < 0.0005) {
                current.current = goal.current;
                setValue(goal.current);
                return; // settled, stop the loop
            }
            setValue(current.current);
            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [target, enabled, rate]);

    return enabled ? value : target;
}
