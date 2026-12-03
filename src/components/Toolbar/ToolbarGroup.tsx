import clsx from "clsx";
import { composeRenderProps, Group } from "react-aria-components";
import styles from "./toolbar.module.css";

export const ToolbarGroup: React.FC<
    React.ComponentPropsWithRef<typeof Group>
> = (props) => {
    return (
        <Group
            {...props}
            className={composeRenderProps(props.className, (className) =>
                clsx(styles["section"], className)
            )}
        />
    );
};
