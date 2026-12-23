import { clsx } from "clsx";
import { ChevronDown } from "lucide-react";
import { useContext } from "react";
import { Button, DisclosureStateContext, Heading } from "react-aria-components";
import { ListIcon } from "@/components/List";
import { Splash, useSplash } from "@/components/Splash";
import styles from "./disclosureHeader.module.css";
import type { DisclosureHeaderProps } from "./types";

/**
 * The interactive header that toggles expansion of a {@link Disclosure} component.
 *
 * Renders a semantic heading enclosing an accessible button trigger equipped with touch ripple
 * feedback (`Splash`), support for optional leading content (`leading`), header label content (`label`),
 * and an automatically rotating chevron indicator icon at the trailing edge.
 *
 * @example
 * ```tsx
 * import {
 *     Disclosure,
 *     DisclosureHeader,
 *     DisclosureLabel,
 *     DisclosurePanel,
 *     DisclosureIcon
 * } from '@adgytec/web-ui-components';
 * import { Shield } from 'lucide-react';
 *
 * <Disclosure>
 *     <DisclosureHeader
 *         leading={<DisclosureIcon icon={Shield} />}
 *         label={<DisclosureLabel>Section Title</DisclosureLabel>}
 *     />
 *     <DisclosurePanel>Section Content</DisclosurePanel>
 * </Disclosure>
 * ```
 */
export const DisclosureHeader: React.FC<DisclosureHeaderProps> = ({
    label,
    leading,
    headingLevel = 3,
}) => {
    const { splashInfo, handlePress } = useSplash();

    const disclosureContext = useContext(DisclosureStateContext);
    const { isExpanded } = disclosureContext || {};

    return (
        <Heading level={headingLevel}>
            <Button
                onPress={handlePress}
                className={clsx(styles["reset"], styles["button"])}
                slot="trigger"
                data-expanded={isExpanded || undefined}
            >
                {splashInfo && <Splash {...splashInfo} />}

                {leading && (
                    <span className={clsx(styles["leading"])}>{leading}</span>
                )}

                <span className={clsx(styles["label"])}>{label}</span>

                <span
                    className={clsx(styles["trailing"])}
                    data-expanded={isExpanded || undefined}
                >
                    <ListIcon icon={ChevronDown} />
                </span>
            </Button>
        </Heading>
    );
};
