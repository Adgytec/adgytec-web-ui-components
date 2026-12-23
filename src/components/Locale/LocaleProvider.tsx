import { useLayoutEffect } from "react";
import { I18nProvider, useLocale } from "react-aria";
import type { LocaleProviderProps } from "./types";

/** Sets the language and direction of the document to those of React Aria. */
const DocumentLocale = () => {
    const { locale, direction } = useLocale();

    useLayoutEffect(() => {
        document.documentElement.lang = locale;
        document.documentElement.dir = direction;
    }, [locale, direction]);

    return null;
};

/**
 * Sets the language of all components, and with it the direction: right to left for
 * languages such as Arabic and Hebrew.
 *
 * React Aria takes the direction from the locale, and the styles from the `dir` of the
 * document, so this sets both. Use it once, around the application: it changes the whole
 * document, as popovers, dialogs and snackbars are rendered in the body.
 *
 * @example
 * ```tsx
 * import { LocaleProvider } from "@adgytec/web-ui-components";
 *
 * <LocaleProvider locale="ar">
 *     <App />
 * </LocaleProvider>
 * ```
 */
export const LocaleProvider: React.FC<LocaleProviderProps> = ({
    locale,
    children,
}) => {
    return (
        <I18nProvider locale={locale}>
            <DocumentLocale />
            {children}
        </I18nProvider>
    );
};
