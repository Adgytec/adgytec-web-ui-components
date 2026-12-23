import type { ReactNode } from "react";

/**
 * Props for the {@link LocaleProvider} component.
 */
export interface LocaleProviderProps {
    /**
     * The BCP 47 tag of the language, such as `"en-IN"` or `"ar"`.
     *
     * @default the language of the browser
     */
    locale?: string;

    /** The application. */
    children?: ReactNode;
}
