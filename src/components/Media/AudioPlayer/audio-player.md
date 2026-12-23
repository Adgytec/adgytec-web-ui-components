# AudioPlayer

## Configurable CSS Tokens

| Token                           | Default Value                            | Description                                                     |
| ------------------------------- | ---------------------------------------- | --------------------------------------------------------------- |
| `--md-audio-player-background`  | `var(--md-sys-color-surface-container)`  | Background color of the player header and actions cards.        |
| `--md-audio-player-label-color` | `var(--md-sys-color-on-surface)`         | Text color of the audio track label/title.                      |
| `--md-audio-player-color`       | `var(--md-sys-color-on-surface-variant)` | Text color of secondary descriptions, timestamps, and controls. |

The `AudioPlayer` component is an expressive, fully-featured audio playback widget adhering to Material Design 3 guidelines. It integrates playback control, track metadata, interactive scrubbing with buffered ranges, duration displays, variable playback speeds, volume control, and network loading/buffering indicators into a cohesive surface.

### Features

- **Inversion of Control**: Uses a render-prop child `(ref) => ReactNode` to bind directly to a native `<audio>` element, giving full control over media sources, formats, preloading, and track elements.
- **Modular & Composable Subcomponents**: Internally composed of standalone subcomponents ([`PlayPauseButton`](../media.md#playpausebutton), [`Seeker`](../media.md#seeker), [`PlaybackRateButton`](../media.md#playbackratebutton), [`Volume`](../media.md#volume), and [`Duration`](../media.md#duration)) that can also be used independently for custom player layouts.
- **Adaptive Headerless Layout**: When neither `label` nor `description` is provided, `AudioPlayer` renders in a compact single-card actions layout with an inline [`LinearProgressIndicator`](../../ProgressIndicator/progress-indicator.md) along the bottom during loading or buffering.
- **Reactive Playback State**: Automatically stays synchronized with native HTML media events through the [`useHTMLMediaPlayback`](../media.md#usehtmlmediaplayback) hook.
- **Wavy Progress Seeker**: Incorporates the expressive [`ProgressSlider`](../../ProgressSlider/progress-slider.md) seeker, showcasing animated sine waves during playback and a solid flat bar when paused.
- **Buffered Range Visualization**: Displays loaded/buffered network data behind the active progress track.
- **Dynamic Time Readouts**: Displays elapsed and total duration in `mm:ss` or `hh:mm:ss` formatted via [`formatTime`](../media.md#formattime).
- **Speed Multiplier Popover**: Allows listeners to choose playback speeds (e.g. `0.5x`, `0.75x`, `1x`, `1.25x`, `1.5x`) inside an accessible popover using [`ConnectedButtonGroup`](../../Button/ButtonGroups/button-group.md).
- **Volume & Mute Control**: Provides an instant mute/unmute toggle alongside a granular percent volume slider (automatically hidden on devices that don't support volume mutation).
- **Loading & Error Recovery**: Displays a [`CircularProgressIndicator`](../../ProgressIndicator/progress-indicator.md) (or inline linear indicator in headerless mode) during loading and buffering, and an error indicator icon when media fails to load. Pressing play while in an error state automatically retries loading the media via `playback.load()`.
- **Accessibility & Custom Labels**: Includes customizable ARIA labels and tooltips via the `controlLabels` prop for screen reader and keyboard accessibility.

---

## Props

The `AudioPlayer` component extends `Omit<React.ComponentPropsWithRef<"div">, "children">`, forwarding standard `div` attributes such as `className`, `style`, and `ref` to the root container element.

| Prop            | Type                                                            | Default                     | Description                                                                         |
| --------------- | --------------------------------------------------------------- | --------------------------- | ----------------------------------------------------------------------------------- |
| `children`      | `(ref: React.RefObject<HTMLAudioElement \| null>) => ReactNode` | —                           | Render prop that mounts the consumer `<audio>` element with the provided ref.       |
| `label`         | `string`                                                        | —                           | Optional title or track name displayed in the player header.                        |
| `description`   | `string`                                                        | —                           | Optional subtitle, artist name, or episode description displayed beneath the label. |
| `playbackRates` | `number[]`                                                      | `[0.5, 0.75, 1, 1.25, 1.5]` | List of playback speed multiplier values available in the speed popover.            |
| `controlLabels` | `MediaControlLabels`                                            | `{}`                        | Localized accessible labels and tooltips for player controls.                       |

### `MediaControlLabels`

See [`MediaControlLabels`](../media.md#mediacontrollabels) for all fields. `AudioPlayer` uses `playPause`, `replay`, `muteUnmute`, `playbackRate`, `seek`, `volume`, `loading`, and `error`:

| Field          | Type     | Description                                                                                           |
| -------------- | -------- | ----------------------------------------------------------------------------------------------------- |
| `playPause`    | `string` | Accessible label and tooltip for the Play/Pause toggle button.                                        |
| `replay`       | `string` | Accessible label and tooltip for the Play button when playback has ended (falls back to `playPause`). |
| `muteUnmute`   | `string` | Accessible label and tooltip for the mute/unmute toggle button.                                       |
| `playbackRate` | `string` | Accessible label and tooltip for the playback speed trigger button and group.                         |
| `seek`         | `string` | Accessible label for the scrubber slider.                                                             |
| `volume`       | `string` | Accessible label for the volume slider.                                                               |
| `loading`      | `string` | Accessible label for the indeterminate loading/buffering spinner.                                     |
| `error`        | `string` | Accessible label for the playback error icon.                                                         |

---

## Keyboard Shortcuts

When the `AudioPlayer` container has focus, the following keyboard shortcuts are available:

| Key               | Action                                                            |
| ----------------- | ----------------------------------------------------------------- |
| `Space` / `Enter` | Toggle play / pause (or retry loading on error).                  |
| `ArrowRight`      | Seek forward by 5 seconds, or 1 second for media under a minute.  |
| `ArrowLeft`       | Seek backward by 5 seconds, or 1 second for media under a minute. |
| `ArrowUp`         | Increase volume by 5%, and unmute.                                |
| `ArrowDown`       | Decrease volume by 5%.                                            |
| `m`               | Toggle mute / unmute.                                             |

Keys held with `Alt`, `Ctrl` or `Meta` are left to the browser, and holding a key down does not repeat the toggles.

## Errors

When the media can't be loaded or played, the player shows an error icon and its play button retries. Inside a `SnackbarRegion` it also shows a snackbar with a retry action, see [`MediaError`](../media.md#mediaerror).

---

## Usage

### Compact Usage (Headerless)

When `label` and `description` are omitted, `AudioPlayer` renders in a streamlined single-card layout without the top header, placing an inline linear progress indicator along the bottom during loading or buffering:

```tsx
import { AudioPlayer } from "@adgytec/web-ui-components";

export function CompactAudioPlayer() {
    return (
        <AudioPlayer>
            {(ref) => (
                <audio
                    ref={ref}
                    src="https://www.w3schools.com/html/horse.mp3"
                    preload="metadata"
                />
            )}
        </AudioPlayer>
    );
}
```

### With Track Metadata (Label & Description)

```tsx
import { AudioPlayer } from "@adgytec/web-ui-components";

export function PodcastAudioPlayer() {
    return (
        <AudioPlayer
            label="Design Systems Deep Dive"
            description="Episode 12: Expressive Motion & Fluid Scrubbing"
        >
            {(ref) => (
                <audio
                    ref={ref}
                    src="/media/podcast-ep12.mp3"
                    preload="metadata"
                />
            )}
        </AudioPlayer>
    );
}
```

### Custom Playback Speeds & Accessible Labels

```tsx
import { AudioPlayer } from "@adgytec/web-ui-components";

export function CustomAudioPlayer() {
    return (
        <AudioPlayer
            label="Audiobook Chapter 1"
            playbackRates={[0.75, 1, 1.25, 1.5, 1.75, 2]}
            controlLabels={{
                playPause: "Play / Pause",
                replay: "Replay track",
                muteUnmute: "Toggle audio output",
                playbackRate: "Playback speed",
                seek: "Seek position",
                volume: "Volume level",
                loading: "Buffering audio...",
                error: "Failed to load audio stream",
            }}
        >
            {(ref) => (
                <audio
                    ref={ref}
                    src="/media/audiobook-ch1.mp3"
                    preload="metadata"
                />
            )}
        </AudioPlayer>
    );
}
```

### Custom Styling

```css
.custom-audio-player {
    --md-audio-player-background: var(--md-sys-color-surface-container-high);
    --md-audio-player-label-color: var(--md-sys-color-primary);
    --md-audio-player-color: var(--md-sys-color-on-surface-variant);
}
```
