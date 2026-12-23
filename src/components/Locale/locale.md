# LocaleProvider

Sets the language of all components, and with it their direction: right to left for languages such as Arabic, Hebrew and Persian. There is no separate setting for the direction.

The direction is read from two places, which have to agree, so the provider sets both:

| Source                           | What it is for                                                                                           |
| -------------------------------- | -------------------------------------------------------------------------------------------------------- |
| React Aria's `I18nProvider`      | Arrow keys, dragging, placement of popovers, date and number formats, and React Aria's own translations. |
| `dir` and `lang` of the document | The layout, through logical properties and `:dir(rtl)`, and the pronunciation of screen readers.         |

## Props

| Prop       | Type        | Default                 | Description                                                  |
| ---------- | ----------- | ----------------------- | ------------------------------------------------------------ |
| `locale`   | `string`    | Language of the browser | The BCP 47 tag of the language, such as `"en-IN"` or `"ar"`. |
| `children` | `ReactNode` | —                       | The application.                                             |

## Usage

Use it once, around the application. It changes the whole document, as popovers, dialogs and snackbars are rendered in the body.

```tsx
import { LocaleProvider } from "@adgytec/web-ui-components";

<LocaleProvider locale="ar">
    <App />
</LocaleProvider>;
```

It replaces the `I18nProvider` of React Aria. Components read the locale and direction with React Aria's `useLocale`.

### Server rendering

The document is set in the browser. When the page is rendered on a server, set `lang` and `dir` on its `<html>` too, so that it does not flip when it loads.
