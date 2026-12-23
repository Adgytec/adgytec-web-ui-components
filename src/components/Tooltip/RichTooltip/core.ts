import { createContext } from "react";

export interface RichTooltipContextValue {
    /** Id of the subhead, which names the tooltip. */
    subheadId?: string;
    /** Id of the text, which names the tooltip too, as there may be no subhead. */
    textId?: string;
}

export const RichTooltipContext = createContext<RichTooltipContextValue>({});
