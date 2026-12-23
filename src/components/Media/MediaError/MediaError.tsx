import { useContext, useEffect } from "react";
import { VisuallyHidden } from "react-aria";
import { Button } from "@/components/Button";
import { SnackbarQueueContext } from "@/components/Snackbar";
import { DEFAULT_MEDIA_LABELS } from "../core";
import type { MediaErrorProps } from "./types";

/**
 * Reports that media failed to load or play, in a snackbar with a retry action.
 *
 * The snackbar stays until it is dismissed, the media loads again or the player is
 * removed. Outside a {@link SnackbarRegion} the message is only announced to screen
 * readers, so the player should show the error state itself too.
 *
 * @example
 * ```tsx
 * <MediaError
 *     mediaLabel="Episode 1"
 *     label="This media can't be played"
 *     retryLabel="Retry"
 *     playback={playback}
 * />
 * ```
 */
export const MediaError: React.FC<MediaErrorProps> = ({
    playback,
    mediaLabel,
    label = DEFAULT_MEDIA_LABELS.error,
    retryLabel = DEFAULT_MEDIA_LABELS.retry,
}) => {
    const queue = useContext(SnackbarQueueContext);
    const failed = playback.status === "error";
    const { load } = playback;
    const message = mediaLabel ? `${mediaLabel}: ${label}` : label;

    useEffect(() => {
        if (!failed || !queue) return;

        const key = queue.add({
            supportingText: message,
            action: (
                <Button color="text" onPress={load}>
                    {retryLabel}
                </Button>
            ),
        });
        return () => queue.close(key);
    }, [failed, queue, message, retryLabel, load]);

    if (!failed || queue) return null;

    return (
        <VisuallyHidden>
            <span role="alert">{message}</span>
        </VisuallyHidden>
    );
};
