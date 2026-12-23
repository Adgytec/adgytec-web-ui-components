import { type ReactNode, useLayoutEffect } from "react";
import { I18nProvider } from "react-aria";
import { useLocalStorage } from "usehooks-ts";
import { ConnectedButton, ConnectedButtonGroup } from "@/components/Button";

type Direction = "ltr" | "rtl";

/** React Aria takes the direction from the locale, so each has one. */
const LOCALES: Record<Direction, string> = { ltr: "en-US", rtl: "ar" };

const useDirection = () =>
    useLocalStorage<Direction>("preview-direction", "ltr");

/**
 * Runs the previews in the chosen direction. It is set on the document, not
 * around the previews, because popovers and snackbars are rendered in the body.
 */
export const PreviewDirection = ({ children }: { children: ReactNode }) => {
    const [direction] = useDirection();
    const locale = LOCALES[direction];

    useLayoutEffect(() => {
        document.documentElement.dir = direction;
        document.documentElement.lang = locale;
    }, [direction, locale]);

    return <I18nProvider locale={locale}>{children}</I18nProvider>;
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
