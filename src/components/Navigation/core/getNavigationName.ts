import type { ReactNode } from "react";

/**
 * Returns the attributes that name a `nav` element, so that screen readers can tell the
 * navigations of a page apart. A name given in the props comes first, then the heading,
 * and then the label when there is no heading to point to.
 */
export const getNavigationName = ({
    props,
    label,
    headingId,
}: {
    props: { "aria-label"?: string; "aria-labelledby"?: string };
    label: ReactNode;
    /** Id of the heading, when it is shown. */
    headingId?: string;
}) => {
    if (props["aria-label"] || props["aria-labelledby"]) {
        return {
            "aria-label": props["aria-label"],
            "aria-labelledby": props["aria-labelledby"],
        };
    }

    if (headingId) return { "aria-labelledby": headingId };
    return { "aria-label": typeof label === "string" ? label : undefined };
};
