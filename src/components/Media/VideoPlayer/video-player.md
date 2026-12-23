# VideoPlayer

## Configurable CSS Tokens

| Token                           | Default Value                            | Description                                                             |
| ------------------------------- | ---------------------------------------- | ----------------------------------------------------------------------- |
| `--md-video-player-background`  | `var(--md-sys-color-surface-container)`  | Background color of the player header, video frame, and controls cards. |
| `--md-video-player-label-color` | `var(--md-sys-color-on-surface)`         | Text color of the video title label.                                    |
| `--md-video-player-color`       | `var(--md-sys-color-on-surface-variant)` | Text color of secondary descriptions, timestamps, and controls.         |

The `VideoPlayer` component is an expressive, accessible video playback widget adhering to Material Design 3 guidelines. It combines a segmented card layout (optional metadata header, interactive video surface with native fullscreen support, and playback controls) with reactive media synchronization, wavy timeline scrubbing, speed controls, and keyboard shortcuts.

### Features

- **Inversion of Control**: Uses a render-prop child `(ref) => ReactNode` to bind directly to a native `<video>` element, giving full control over sources, posters, `playsInline`, preloading, and `<track>` elements.
- **Modular & Composable Subcomponents**: Internally composed of standalone subcomponents ([`PlayPauseButton`](../media.md#playpausebutton), [`Seeker`](../media.md#seeker), [`PlaybackRateButton`](../media.md#playbackratebutton), [`Volume`](../media.md#volume), and [`Duration`](../media.md#duration)) that can also be used independently for custom player layouts.
- **Adaptive Headerless Layout**: When neither `label` nor `description` is provided, `VideoPlayer` omits the top header card, rounds the upper corners of the video surface, and renders an inline [`LinearProgressIndicator`](../../ProgressIndicator/progress-indicator.md) at the bottom edge of the controls card during loading or buffering. When `label` or `description` is present, loading/buffering displays a [`CircularProgressIndicator`](../../ProgressIndicator/progress-indicator.md) in the header.
- **Interactive Video Surface**: Pressing or clicking the video surface toggles play/pause (or retries loading on error) when native fullscreen controls are inactive.
- **Native Fullscreen Support**: Uses [`useHTMLVideoPlayback`](../media.md#usehtmlvideoplayback) to detect fullscreen availability (`requestFullscreen` or Safari/iOS `webkitEnterFullscreen`), display an overlay fullscreen [`IconButton`](../../Button/IconButton/icon-button.md) in the bottom-right corner of the video surface (dimmed to `0.25` opacity while playing unless hovered or focused), and automatically enable native `<video>` controls while fullscreen.
- **Keyboard Shortcuts**: Supports play/pause, seeking, volume adjustment, mute toggling, and fullscreen activation directly from the focused player container.
- **Wavy Progress Seeker & Buffered Ranges**: Incorporates the expressive [`ProgressSlider`](../../ProgressSlider/progress-slider.md) seeker with animated sine waves during playback, a flat bar when paused, and buffered range visualization.
- **Speed Multiplier Popover & Volume Control**: Provides a playback speed selector and an instant mute/unmute toggle alongside a granular volume slider.
- **Accessibility & Custom Labels**: Supports localized ARIA labels and tooltips via `controlLabels` (`MediaControlLabels`), including `error` and `fullScreen`.

---

## Props

The `VideoPlayer` component extends `Omit<React.ComponentPropsWithRef<"div">, "children">`, forwarding standard `div` attributes such as `className`, `style`, and `ref` to the root container element.

| Prop            | Type                                                            | Default                     | Description                                                                                                                                                                           |
| --------------- | --------------------------------------------------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`      | `(ref: React.RefObject<HTMLVideoElement \| null>) => ReactNode` | —                           | Render prop that mounts the consumer `<video>` element with the provided ref.                                                                                                         |
| `label`         | `string`                                                        | —                           | Optional title or video name displayed in the player header.                                                                                                                          |
| `description`   | `string`                                                        | —                           | Optional subtitle or description displayed beneath the label.                                                                                                                         |
| `playbackRates` | `number[]`                                                      | `[0.5, 0.75, 1, 1.25, 1.5]` | List of playback speed multiplier values available in the speed popover.                                                                                                              |
| `quality`       | `VideoQuality`                                                  | —                           | Quality choices of a video with several renditions, such as an HLS stream. With two or more options, the speed button gives way to a settings button with speed and quality submenus. |
| `controlLabels` | `MediaControlLabels`                                            | `{}`                        | Localized accessible labels and tooltips for player controls.                                                                                                                         |

### `MediaControlLabels`

See [`MediaControlLabels`](../media.md#mediacontrollabels) for the full field reference, including `playPause`, `replay`, `muteUnmute`, `playbackRate`, `seek`, `volume`, `loading`, `error`, and `fullScreen`.

---

## Keyboard Shortcuts

When the `VideoPlayer` container has focus, the following keyboard shortcuts are available:

| Key               | Action                                                            |
| ----------------- | ----------------------------------------------------------------- |
| `Space` / `Enter` | Toggle play / pause (or retry loading on error).                  |
| `ArrowRight`      | Seek forward by 5 seconds, or 1 second for media under a minute.  |
| `ArrowLeft`       | Seek backward by 5 seconds, or 1 second for media under a minute. |
| `ArrowUp`         | Increase volume by 5%, and unmute.                                |
| `ArrowDown`       | Decrease volume by 5%.                                            |
| `m`               | Toggle mute / unmute.                                             |
| `f`               | Enter native fullscreen (when supported).                         |

Keys held with `Alt`, `Ctrl` or `Meta` are left to the browser, and holding a key down does not repeat the toggles.

## Errors

When the media can't be loaded or played, the player shows an error icon and its play button retries. Inside a `SnackbarRegion` it also shows a snackbar with a retry action, see [`MediaError`](../media.md#mediaerror).

---

## Usage

### Compact Usage (Headerless)

When `label` and `description` are omitted, `VideoPlayer` omits the header card and displays an inline linear progress indicator during loading or buffering:

```tsx
import { VideoPlayer } from "@adgytec/web-ui-components";

export function CompactVideoPlayer() {
    return (
        <VideoPlayer>
            {(ref) => (
                <video
                    ref={ref}
                    src="https://cdn.jsdelivr.net/gh/chthomos/video-media-samples@master/big-buck-bunny-480p-30sec.mp4"
                    preload="metadata"
                    playsInline
                />
            )}
        </VideoPlayer>
    );
}
```

### With Video Metadata (Label & Description)

```tsx
import { VideoPlayer } from "@adgytec/web-ui-components";

export function FeaturedVideoPlayer() {
    return (
        <VideoPlayer
            label="Elephant Dream"
            description="The first Blender Open Movie from 2006"
        >
            {(ref) => (
                <video
                    ref={ref}
                    src="https://cdn.jsdelivr.net/gh/chthomos/video-media-samples@master/big-buck-bunny-1080p-60fps-30sec.mp4"
                    preload="metadata"
                    playsInline
                />
            )}
        </VideoPlayer>
    );
}
```

### Quality Choices (HLS and other renditions)

The player does not know how a video is delivered. Pass the choices and react to the change, such as with `hls.js`:

```tsx
<VideoPlayer
    controlLabels={{ settings: "Settings", quality: "Quality" }}
    quality={{
        options: [
            { id: "auto", label: `Auto (${currentHeight}p)` },
            ...levels.map((level, index) => ({
                id: String(index),
                label: `${level.height}p`,
            })),
        ],
        value: chosen,
        onChange: (id) => {
            setChosen(id);
            hls.currentLevel = id === "auto" ? -1 : Number(id);
        },
    }}
>
    {(ref) => <video ref={ref} playsInline />}
</VideoPlayer>;
```

With fewer than two options the speed button is shown as before.

### Custom Playback Speeds & Accessible Labels

```tsx
import { VideoPlayer } from "@adgytec/web-ui-components";

export function CustomVideoPlayer() {
    return (
        <VideoPlayer
            label="Product Walkthrough"
            playbackRates={[0.75, 1, 1.25, 1.5, 2]}
            controlLabels={{
                playPause: "Play / Pause",
                replay: "Replay video",
                muteUnmute: "Toggle audio output",
                playbackRate: "Playback speed",
                seek: "Seek position",
                volume: "Volume level",
                loading: "Buffering video...",
                fullScreen: "Enter fullscreen",
            }}
        >
            {(ref) => (
                <video
                    ref={ref}
                    src="/media/walkthrough.mp4"
                    preload="metadata"
                    playsInline
                />
            )}
        </VideoPlayer>
    );
}
```

### Custom Styling

```css
.custom-video-player {
    inline-size: min(50dvi, 50rem);
    --md-video-player-background: var(--md-sys-color-surface-container-high);
    --md-video-player-label-color: var(--md-sys-color-primary);
    --md-video-player-color: var(--md-sys-color-on-surface-variant);
}
```
