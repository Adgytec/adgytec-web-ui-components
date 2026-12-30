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

### `formatSpokenTime`

Formats a duration as words for screen readers, in the given locale.

```ts
import { formatSpokenTime } from "@adgytec/web-ui-components";

formatSpokenTime(65, "en"); // "1 minute, 5 seconds"
```

### `useElementRef`

Returns a ref and the element it points at, as `[ref, element]`. Pass both to `useHTMLMediaPlayback` or `useHTMLVideoPlayback` in a custom player, so its controls follow a media element that is replaced or mounted later.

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

| Method                  | Type                      | Description                                                                        |
| ----------------------- | ------------------------- | ---------------------------------------------------------------------------------- |
| `getCurrentTime()`      | `() => number`            | The position right now, for what moves with it on every frame.                     |
| `load()`                | `() => void`              | Reloads the media element. After an error, retries from the position it failed at. |
| `play()`                | `() => Promise<void>`     | Initiates playback. Resolves when playback successfully begins.                    |
| `pause()`               | `() => void`              | Pauses media playback.                                                             |
| `togglePlayPause()`     | `() => Promise<void>`     | Toggles between playback and paused states.                                        |
| `seekTo(time)`          | `(time: number) => void`  | Seeks playback to the specified timestamp in seconds.                              |
| `setPlaybackRate(rate)` | `(rate: number) => void`  | Sets playback speed multiplier.                                                    |
| `mute()`                | `() => void`              | Mutes audio output.                                                                |
| `unmute()`              | `() => void`              | Unmutes audio output and restores an audible volume level if previously 0.         |
| `toggleMuteUnmute()`    | `() => void`              | Toggles audio between muted and unmuted states.                                    |
| `setVolume(value)`      | `(value: number) => void` | Sets audio volume level between 0.0 and 1.0.                                       |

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

Buttons are named after what pressing them does, so prefer `play` and `pause` to the single `playPause`. Screen readers get an English default for each missing label (`DEFAULT_MEDIA_LABELS`); a tooltip is only shown for a label that is given.

| Field          | Type     | Description                                                                                         |
| -------------- | -------- | --------------------------------------------------------------------------------------------------- |
| `playPause`    | `string` | Play/pause button, for the states without a label of their own.                                     |
| `play`         | `string` | Play/pause button while paused (falls back to `playPause`).                                         |
| `pause`        | `string` | Play/pause button while playing (falls back to `playPause`).                                        |
| `replay`       | `string` | Play/pause button when playback has ended (falls back to `playPause`).                              |
| `retry`        | `string` | Play/pause button after an error (falls back to `playPause`), and the action of the error snackbar. |
| `muteUnmute`   | `string` | Mute button, for the states without a label of their own.                                           |
| `mute`         | `string` | Mute button while there is sound (falls back to `muteUnmute`).                                      |
| `unmute`       | `string` | Mute button while there is none (falls back to `muteUnmute`).                                       |
| `playbackRate` | `string` | Playback speed button and options, or the speed submenu of the settings menu.                       |
| `settings`     | `string` | Settings button (`VideoPlayer` with `quality`).                                                     |
| `quality`      | `string` | Quality submenu of the settings menu (`VideoPlayer` with `quality`).                                |
| `seek`         | `string` | Seek slider.                                                                                        |
| `elapsed`      | `string` | Says what the elapsed time is, for screen readers.                                                  |
| `duration`     | `string` | Says what the total time is, for screen readers.                                                    |
| `volume`       | `string` | Volume slider.                                                                                      |
| `loading`      | `string` | Loading/buffering indicator.                                                                        |
| `error`        | `string` | Message of the error snackbar, and name of the error icon.                                          |
| `fullScreen`   | `string` | Fullscreen button (`VideoPlayer`).                                                                  |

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
- Moves on every frame during playback, where the playback has `getCurrentTime()`. Without it, the slider moves with `currentTime`, a few times a second.
- Displays network buffered ranges via `playback.buffered`.
- Arrow keys move by 5 seconds, or by 1 second for media under a minute.
- Runs from left to right in right-to-left layouts too, as media timelines and the play icon do.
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

A settings button that opens a menu with a submenu for each setting. Each item shows the current choice at its end, and each submenu is a single-select list with the current choice checked. A [`VideoPlayer`](./VideoPlayer/video-player.md) shows it in place of the `PlaybackRateButton` when it has a `quality` with two or more options.

#### Props

| Prop       | Type             | Default | Description                                                                                         |
| ---------- | ---------------- | ------- | --------------------------------------------------------------------------------------------------- |
| `settings` | `MediaSetting[]` | —       | The settings in order: `id`, `label`, `icon`, `options` (`id` and `label`), `value` and `onChange`. |
| `label`    | `string`         | —       | Accessible label and tooltip for the trigger button.                                                |

---

### `MediaError`

Reports that media failed to load or play, in a [snackbar](../Snackbar/snackbar.md) with a retry action. The snackbar stays until it is dismissed, the media loads again or the player is removed. Outside a `SnackbarRegion` the message is only announced to screen readers. Both players include it.

#### Props

| Prop         | Type                 | Default         | Description                                         |
| ------------ | -------------------- | --------------- | --------------------------------------------------- |
| `playback`   | `MediaErrorPlayback` | —               | Media playback state and action (`status`, `load`). |
| `mediaLabel` | `string`             | —               | Name of the media, put before the message.          |
| `label`      | `string`             | English default | The message.                                        |
| `retryLabel` | `string`             | `"Retry"`       | Label of the retry action.                          |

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
