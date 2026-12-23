import type { ReactNode } from "react";
import { useLocalStorage } from "usehooks-ts";
import { ConnectedButton, ConnectedButtonGroup } from "@/components/Button";
import { LocaleProvider } from "@/components/Locale";

type Direction = "ltr" | "rtl";

/** React Aria takes the direction from the locale, so each has one. */
const LOCALES: Record<Direction, string> = { ltr: "en-US", rtl: "ar" };

const useDirection = () =>
    useLocalStorage<Direction>("preview-direction", "ltr");

/** Runs the previews in the chosen direction. */
export const PreviewDirection = ({ children }: { children: ReactNode }) => {
    const [direction] = useDirection();

    return (
        <LocaleProvider locale={LOCALES[direction]}>{children}</LocaleProvider>
    );
};

/** Switches all previews between left-to-right and right-to-left. */
export const DirectionToggle = () => {
    const [direction, setDirection] = useDirection();

    return (
        <ConnectedButtonGroup
            aria-label="Direction"
            size="extra-small"
            disallowEmptySelection
            selectedKeys={[direction]}
            onSelectionChange={(keys) => {
                const [key] = keys;
                if (key) setDirection(key as Direction);
            }}
        >
            <ConnectedButton id="ltr">LTR</ConnectedButton>
            <ConnectedButton id="rtl">RTL</ConnectedButton>
        </ConnectedButtonGroup>
    );
};
