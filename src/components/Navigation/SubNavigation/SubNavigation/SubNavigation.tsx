import clsx from "clsx";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { type ReactNode, useContext, useLayoutEffect, useRef } from "react";
import { FocusScope, useId, useLocale, useObjectRef } from "react-aria";
import { Header, Heading } from "react-aria-components";
import { createPortal } from "react-dom";
import { Transition } from "react-transition-group";
import { IconButton } from "@/components/Button";
import { useInDialog } from "@/components/Dialog";
import { typography } from "@/utils";
import {
    getNavigationName,
    NavigationStyles,
    NavLabelContext,
    SubNavigationHeaderStyles,
    useNavigationInfo,
} from "../../core";
import { useNavigationContainer, useNavigationContext } from "../../Navigation";
import { NavigationScrollContainer } from "../../NavigationScrollContainer";
import { useNavigationState } from "../../NavigationState";

/**
 * Props for the [`SubNavigation`](src/components/Navigation/SubNavigation/SubNavigation/SubNavigation.tsx) component.
 */
export interface SubNavigationProps extends React.ComponentPropsWithRef<"nav"> {
    /**
     * Heading title displayed at the top of the sub-navigation panel.
     * If omitted, inherits the label provided to the ancestor
     * [`SubNavigationTrigger`](src/components/Navigation/SubNavigation/SubNavigationTrigger/SubNavigationTrigger.tsx).
     */
    label?: ReactNode;

    /**
     * The semantic heading level for the sub-navigation header title (e.g. 1-6).
     *
     * @default 3
     */
    headingLevel?: number;

    /**
     * Accessible label of the button that goes back to the previous level.
     *
     * @default "Back"
     */
    backAriaLabel?: string;
}

/**
 * Secondary sliding navigation panel rendered into the root navigation container via a React Portal.
 *
 * Provides a dedicated header with an animated back button (adapting width and alignment based on the active navigation variant),
 * accessible focus containment via `FocusScope`, slide-in transition animations, and independent scroll position synchronization.
 *
 * @example
 * ```tsx
 * import {
 *     SubNavigationTrigger,
 *     NavigationButton,
 *     SubNavigation,
 *     NavigationLink,
 * } from "@adgytec/web-ui-components";
 * import { Folder, Plus } from "lucide-react";
 *
 * <SubNavigationTrigger stateID="projects" label="Projects">
 *     <NavigationButton icon={Folder} />
 *     <SubNavigation>
 *         <NavigationLink href="/projects/new" label="New Project" icon={Plus} />
 *     </SubNavigation>
 * </SubNavigationTrigger>
 * ```
 */
export const SubNavigation: React.FC<SubNavigationProps> = ({
    className,
    label,
    children,
    inert,
    ref,
    style,
    headingLevel = 3,
    backAriaLabel = "Back",
    ...props
}) => {
    const headingId = useId();
    const backButtonRef = useRef<HTMLButtonElement>(null);
    const isRTL = useLocale().direction === "rtl";
    const subNavRef = useObjectRef(ref);

    const isInModal = useInDialog();

    const { variant } = useNavigationContext();
    const { id, depth } = useNavigationInfo();
    const { isInert, isSubNavigationOpen } = useNavigationState();
    const { container } = useNavigationContainer();

    const triggerLabel = useContext(NavLabelContext);
    const headerLabel = label ?? triggerLabel;

    const renderHeading = variant === "expanded" && !!headerLabel;
    const isOpen = isSubNavigationOpen(id);

    // The level below can't be used while this one is open, so take the focus from it.
    // Leave the focus alone when it is elsewhere: a navigation can also be shown with
    // this level open already.
    useLayoutEffect(() => {
        if (isOpen && container?.contains(document.activeElement)) {
            backButtonRef.current?.focus();
        }
    }, [isOpen, container]);

    if (container === null) return null;

    return createPortal(
        <Transition
            nodeRef={subNavRef}
            timeout={{
                enter: 0,
                exit: 150,
            }}
            in={isOpen}
            mountOnEnter
            unmountOnExit
        >
            {(status) => (
                <FocusScope restoreFocus>
                    <nav
                        ref={subNavRef}
                        className={clsx(NavigationStyles, className)}
                        {...props}
                        {...getNavigationName({
                            props,
                            label: headerLabel,
                            headingId: renderHeading ? headingId : undefined,
                        })}
                        style={{
                            ...style,
                            zIndex: depth + 1,
                        }}
                        inert={inert ?? isInert(depth)}
                        data-header={true}
                        data-status={status}
                        data-sub-nav={true}
                        data-modal={isInModal || undefined}
                    >
                        <Header
                            className={clsx(SubNavigationHeaderStyles)}
                            data-variant={variant}
                        >
                            <IconButton
                                ref={backButtonRef}
                                icon={isRTL ? ArrowRight : ArrowLeft}
                                aria-label={backAriaLabel}
                                color="standard"
                                slot="close"
                                width={
                                    variant === "collapsed" ? "wide" : undefined
                                }
                                data-close-button
                            />

                            {renderHeading && (
                                <Heading
                                    id={headingId}
                                    level={headingLevel}
                                    className={clsx(typography.titleLarge)}
                                    data-heading
                                >
                                    {headerLabel}
                                </Heading>
                            )}
                        </Header>

                        <NavigationScrollContainer data-variant={variant}>
                            {children}
                        </NavigationScrollContainer>
                    </nav>
                </FocusScope>
            )}
        </Transition>,
        container
    );
};
