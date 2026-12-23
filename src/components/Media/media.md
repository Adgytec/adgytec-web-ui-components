# Media

The `Media` module provides audio and video playback components, hooks, and utilities implementing Material Design 3 styling with reactive playback synchronization.

## Components

- [AudioPlayer](./AudioPlayer/audio-player.md): An all-in-one audio playback interface featuring track metadata, play/pause controls, wavy scrub slider with buffered ranges, duration displays, speed popover, and volume control.
- [VideoPlayer](./VideoPlayer/video-player.md): An expressive video playback interface featuring optional track metadata, interactive press-to-toggle video surface, keyboard shortcuts, native fullscreen support, wavy scrub slider, speed popover, and volume control.
- `PlayPauseButton`: Accessible playback toggle button supporting play, pause, replay, and error retry states.
- `Seeker`: Interactive scrub slider featuring an animated wavy active track, buffered network ranges, and duration timestamps.
- `Duration`: Compact timestamp readout displaying current playback/scrub position and total duration.
- `PlaybackRateButton`: Trigger button and popover menu for selecting playback speeds.
- `MediaSettingsButton`: Settings button whose menu has a submenu for the playback speed and one for the video quality.
- `Volume`: Combined mute toggle button and granular volume slider.

---

## Hooks & Utilities

### `useHTMLMediaPlayback`

A custom React hook that connects to an HTML `<audio>` or `<video>` element via a React `RefObject`. It subscribes to native media events and exposes a unified reactive state and stable controller actions.

```tsx
import { useRef } from "react";
import { useHTMLMediaPlayback, formatTime } from "@adgytec/web-ui-components";

export function CustomMediaComponent() {
    const audioRef = useRef<HTMLAudioElement>(null);
    const playback = useHTMLMediaPlayback(audioRef);

    return (
        <div>
            <audio ref={audioRef} src="/media/sample.mp3" preload="metadata" />
            <button type="button" onClick={() => playback.togglePlayPause()}>
                {playback.paused ? "Play" : "Pause"}
            </button>
            <span>
                {formatTime(playback.currentTime)} /{" "}
                {formatTime(playback.duration)}
            </span>
        </div>
    );
}
```

### `useHTMLVideoPlayback`

A custom React hook built on top of [`useHTMLMediaPlayback`](#usehtmlmediaplayback) that connects to an HTML `<video>` element via a React `RefObject` and adds native browser fullscreen support (`requestFullscreen` and Safari/iOS `webkitEnterFullscreen`). It automatically manages the element's `controls` attribute so native controls are shown only while fullscreen is active.

```tsx
import { useRef } from "react";
import { useHTMLVideoPlayback } from "@adgytec/web-ui-components";

export function CustomVideoComponent() {
    const videoRef = useRef<HTMLVideoElement>(null);
    const playback = useHTMLVideoPlayback(videoRef);

    return (
        <div>
            <video ref={videoRef} src="/media/sample.mp4" playsInline />
            <button type="button" onClick={() => playback.togglePlayPause()}>
                {playback.paused ? "Play" : "Pause"}
            </button>
            {playback.canFullscreen && (
                <button
                    type="button"
                    onClick={() => playback.enterFullscreen()}
                >
                    Fullscreen
                </button>
            )}
        </div>
    );
}
```

### `formatTime`

Converts a duration in seconds into a standard clock timestamp string (`mm:ss` or `hh:mm:ss` when duration exceeds 1 hour). Non-finite, negative, or `NaN` inputs safely default to `"00:00"`.

```ts
import { formatTime } from "@adgytec/web-ui-components";

formatTime(45); // "00:45"
formatTime(125); // "02:05"
formatTime(3665); // "01:01:05"
formatTime(NaN); // "00:00"
```

### `timeRangesToArray`

Converts a DOM `TimeRanges` snapshot into an array of plain `BufferRange` objects `{ start: number, end: number }`, automatically merging fragments separated by tiny gaps (e.g. for MSE streaming playback).

```ts
import { timeRangesToArray } from "@adgytec/web-ui-components";

const bufferRanges = timeRangesToArray(audioElement.buffered);
```

### `showProgressIndicator`

Returns `true` when a `MediaPlaybackState["status"]` is `"loading"` or `"buffering"`.

---

## Interfaces & Types

### `MediaPlaybackState`

| Field          | Type                                                       | Description                                                       |
| -------------- | ---------------------------------------------------------- | ----------------------------------------------------------------- |
| `buffered`     | `BufferRange[]`                                            | Array of loaded/buffered time ranges.                             |
| `currentTime`  | `number`                                                   | Current playback position in seconds.                             |
| `duration`     | `number`                                                   | Total duration of the media in seconds.                           |
| `ended`        | `boolean`                                                  | Whether playback reached the end of the media track.              |
| `muted`        | `boolean`                                                  | Whether audio output is currently muted.                          |
| `paused`       | `boolean`                                                  | Whether media playback is currently paused.                       |
| `playbackRate` | `number`                                                   | Current playback speed multiplier.                                |
| `volume`       | `number`                                                   | Current audio volume level from 0.0 (silent) to 1.0 (maximum).    |
| `status`       | `"idle" \| "loading" \| "ready" \| "buffering" \| "error"` | High-level playback status indicating readiness or network state. |

### `MediaPlaybackActions`

| Method                  | Type                      | Description                                                                         |
| ----------------------- | ------------------------- | ----------------------------------------------------------------------------------- |
| `load()`                | `() => void`              | Reloads the media element, resetting playback state or retrying after a load error. |
| `play()`                | `() => Promise<void>`     | Initiates playback. Resolves when playback successfully begins.                     |
| `pause()`               | `() => void`              | Pauses media playback.                                                              |
| `togglePlayPause()`     | `() => Promise<void>`     | Toggles between playback and paused states.                                         |
| `seekTo(time)`          | `(time: number) => void`  | Seeks playback to the specified timestamp in seconds.                               |
| `setPlaybackRate(rate)` | `(rate: number) => void`  | Sets playback speed multiplier.                                                     |
| `mute()`                | `() => void`              | Mutes audio output.                                                                 |
| `unmute()`              | `() => void`              | Unmutes audio output and restores an audible volume level if previously 0.          |
| `toggleMuteUnmute()`    | `() => void`              | Toggles audio between muted and unmuted states.                                     |
| `setVolume(value)`      | `(value: number) => void` | Sets audio volume level between 0.0 and 1.0.                                        |

### `MediaPlayback`

Combined interface extending both `MediaPlaybackState` and `MediaPlaybackActions`.

### `VideoPlayback`

Extended interface inheriting all fields and actions from [`MediaPlayback`](#mediaplayback), adding native fullscreen state and control:

| Field / Method      | Type                  | Description                                                                            |
| ------------------- | --------------------- | -------------------------------------------------------------------------------------- |
| `isFullscreen`      | `boolean`             | `true` while the video is in native fullscreen (standard API or iPhone native player). |
| `canFullscreen`     | `boolean`             | `false` when fullscreen is unavailable (unsupported browser or restricted iframe).     |
| `enterFullscreen()` | `() => Promise<void>` | Enters browser-native fullscreen. Must be invoked from a user interaction.             |

### `MediaControlLabels`

Shared accessible label and tooltip configuration accepted by [`AudioPlayer`](./AudioPlayer/audio-player.md) and [`VideoPlayer`](./VideoPlayer/video-player.md) via `controlLabels`:

| Field          | Type     | Description                                                                                           |
| -------------- | -------- | ----------------------------------------------------------------------------------------------------- |
| `playPause`    | `string` | Accessible label and tooltip for the Play/Pause toggle button.                                        |
| `replay`       | `string` | Accessible label and tooltip for the Play button when playback has ended (falls back to `playPause`). |
| `muteUnmute`   | `string` | Accessible label and tooltip for the mute/unmute toggle button.                                       |
| `playbackRate` | `string` | Accessible label and tooltip for the playback speed trigger button and popover options.               |
| `settings`     | `string` | Accessible label and tooltip for the settings button (`VideoPlayer` with `quality`).                  |
| `quality`      | `string` | Label of the quality submenu of the settings menu (`VideoPlayer` with `quality`).                     |
| `seek`         | `string` | Accessible label for the scrubber slider.                                                             |
| `volume`       | `string` | Accessible label for the volume slider.                                                               |
| `loading`      | `string` | Accessible label for the indeterminate loading/buffering indicator.                                   |
| `error`        | `string` | Accessible label for the error state icon (`AudioPlayer` and `VideoPlayer`).                          |
| `fullScreen`   | `string` | Accessible label and tooltip for the fullscreen button (`VideoPlayer`).                               |

---

## Composable Media Components

Each subcomponent receives the unified `playback` object returned by [`useHTMLMediaPlayback`](#usehtmlmediaplayback) (or a subset satisfying its interface), making it simple to assemble custom player surfaces.

### `PlayPauseButton`

An accessible playback toggle button supporting play, pause, replay, and error retry states:
- Toggles between `Play` and `Pause` icons based on `playback.paused`.
- Automatically renders a `RefreshCcw` replay icon when playback reaches the end (`playback.ended`).
- If pressed during an error state (`playback.status === "error"`), calls `playback.load()` to retry loading the media resource.

#### Props

| Prop       | Type              | Default | Description                                                           |
| ---------- | ----------------- | ------- | --------------------------------------------------------------------- |
| `playback` | `PlayPause`       | —       | Media playback state and actions (`ended`, `paused`, `status`, etc.). |
| `label`    | `string`          | —       | Accessible label and tooltip for the button.                          |
| `size`     | `ButtonSize`      | —       | Button size variant (`"extra-small"`, `"small"`, `"medium"`, etc.).   |
| `width`    | `IconButtonWidth` | —       | Width variant (`"narrow"`, `"standard"`, `"wide"`).                   |

---

### `Seeker`

Combines [`ProgressSlider`](../ProgressSlider/progress-slider.md) and [`Duration`](#duration) into an interactive timeline scrubber:
- Real-time scrubbing: tracks temporary scrub position locally while dragging and commits via `playback.seekTo()` on release.
- Expressive wavy active track: renders an animated sine wave during active playback (`!playback.paused`).
- Displays network buffered ranges via `playback.buffered`.
- Disables interaction when duration is unavailable or while in an error state (`playback.status === "error"`).

#### Props

| Prop       | Type             | Default | Description                                                                   |
| ---------- | ---------------- | ------- | ----------------------------------------------------------------------------- |
| `playback` | `SeekerPlayback` | —       | Media playback state and actions (`currentTime`, `duration`, `seekTo`, etc.). |
| `label`    | `string`         | —       | Accessible label (`aria-label`) for the scrubber slider.                      |

---

### `Duration`

Compact timestamp readout displaying the current elapsed / scrub time and total track duration formatted with [`formatTime`](#formattime):

#### Props

| Prop        | Type               | Default | Description                                                                     |
| ----------- | ------------------ | ------- | ------------------------------------------------------------------------------- |
| `playback`  | `DurationPlayback` | —       | Media playback state providing `currentTime` and `duration`.                    |
| `scrubTime` | `number \| null`   | —       | Optional temporary scrub timestamp that overrides `currentTime` while dragging. |

---

### `PlaybackRateButton`

A trigger button displaying the current playback speed (e.g. `1x`, `1.5x`) that opens an accessible popover with speed multiplier options:

#### Props

| Prop            | Type           | Default | Description                                                           |
| --------------- | -------------- | ------- | --------------------------------------------------------------------- |
| `playback`      | `PlaybackRate` | —       | Media playback state and actions (`playbackRate`, `setPlaybackRate`). |
| `playbackRates` | `number[]`     | —       | List of selectable playback speed multiplier options.                 |
| `label`         | `string`       | —       | Accessible label and tooltip for the trigger button.                  |

---

### `MediaSettingsButton`

A settings button that opens a menu with a submenu for the playback speed and one for the video quality. Each item shows the current choice at its end, and each submenu is a single-select list with the current choice checked. A [`VideoPlayer`](./VideoPlayer/video-player.md) shows it in place of the `PlaybackRateButton` when it has a `quality` with two or more options.

#### Props

| Prop                | Type           | Default            | Description                                                                |
| ------------------- | -------------- | ------------------ | -------------------------------------------------------------------------- |
| `playback`          | `PlaybackRate` | —                  | Media playback state and actions (`playbackRate`, `setPlaybackRate`).      |
| `playbackRates`     | `number[]`     | —                  | List of selectable playback speed multiplier options.                      |
| `quality`           | `VideoQuality` | —                  | The quality choices: `options` (`id` and `label`), `value` and `onChange`. |
| `label`             | `string`       | —                  | Accessible label and tooltip for the trigger button.                       |
| `playbackRateLabel` | `string`       | `"Playback speed"` | Label of the speed submenu.                                                |
| `qualityLabel`      | `string`       | `"Quality"`        | Label of the quality submenu.                                              |

---

### `Volume`

Media volume controller integrating an instant mute/unmute toggle button and a granular slider:
- Mute toggle updates immediately and restores previous audible level when unmuting.
- Granular volume slider automatically hides on platforms that restrict programmatic volume control (such as iOS browsers) via [`useCanSetVolume`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/volume).
- Disables the volume slider when audio is muted.

#### Props

| Prop          | Type             | Default | Description                                                              |
| ------------- | ---------------- | ------- | ------------------------------------------------------------------------ |
| `playback`    | `VolumePlayback` | —       | Media playback state and actions (`muted`, `volume`, `setVolume`, etc.). |
| `buttonLabel` | `string`         | —       | Accessible label and tooltip for the mute/unmute toggle button.          |
| `sliderLabel` | `string`         | —       | Accessible label (`aria-label`) for the volume slider.                   |

---

## Composing a Custom Media Player

Using `useHTMLMediaPlayback` together with the composable media components allows building bespoke player layouts:

```tsx
import { useRef } from "react";
import {
    useHTMLMediaPlayback,
    PlayPauseButton,
    Seeker,
    PlaybackRateButton,
    Volume,
} from "@adgytec/web-ui-components";

export function CustomAudioPlayer() {
    const audioRef = useRef<HTMLAudioElement>(null);
    const playback = useHTMLMediaPlayback(audioRef);

    return (
        <div style={{ display: "grid", gap: 16, padding: 16, maxWidth: 500 }}>
            <audio
                ref={audioRef}
                src="https://www.w3schools.com/html/horse.mp3"
                preload="metadata"
            />

            <Seeker label="Scrubber" playback={playback} />

            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <PlayPauseButton
                    label="Play / Pause"
                    size="small"
                    playback={playback}
                />

                <PlaybackRateButton
                    label="Playback Speed"
                    playbackRates={[0.5, 0.75, 1, 1.25, 1.5, 2]}
                    playback={playback}
                />

                <Volume
                    buttonLabel="Mute / Unmute"
                    sliderLabel="Volume"
                    playback={playback}
                />
            </div>
        </div>
    );
}
```
