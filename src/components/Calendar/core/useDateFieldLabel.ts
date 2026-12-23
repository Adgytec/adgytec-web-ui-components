import { useLocale } from "react-aria";

/** Returns the word for a part of a date, such as "month", in the current locale. */
export const useDateFieldLabel = (field: "month" | "year"): string => {
    const { locale } = useLocale();
    return (
        new Intl.DisplayNames(locale, { type: "dateTimeField" }).of(field) ??
        field
    );
};
