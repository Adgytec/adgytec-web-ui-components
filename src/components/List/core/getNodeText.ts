import { isValidElement, type ReactNode } from "react";

/**
 * The text in a node, or `undefined` when there is none. Text that a component adds by
 * itself is not known before it renders, so only text passed as children is found.
 */
export function getNodeText(node: ReactNode): string | undefined {
    const parts: string[] = [];

    const collect = (part: ReactNode) => {
        if (typeof part === "string" || typeof part === "number") {
            parts.push(String(part));
        } else if (Array.isArray(part)) {
            part.forEach(collect);
        } else if (isValidElement<{ children?: ReactNode }>(part)) {
            collect(part.props.children);
        }
    };

    collect(node);

    return parts.join("").trim() || undefined;
}
