# basis104

A basic but complete React UI library for data-heavy screens: ERP, CMS and factory systems. Performance comes first, the look is plain, and everything works from the keyboard.

**Docs and live demos:** <https://basis104.vercel.app/> (mirror: <https://jherkyesse.github.io/basis104/>)

The docs are in English, 繁體中文 and 日本語.

## Principles

- **Performance first.** Large data is virtualized, and pressing a button re-renders nothing. Changing the theme, size or density restyles the page through CSS without a React render.
- **Native elements.** The library uses `<button>`, `<dialog>` (Modal, Drawer), `<details>`, `<kbd>`, range inputs and the popover API, so focus, keyboard support and screen readers behave the way the browser intends.
- **States live in CSS.** Hover, selection and press feedback are style rules. Press feedback is a `transform: scale` and nothing else.
- **No flashy animation.** Changes show in the next frame.
- **Compact by default.** Density goes from spacious to tight. Every spacing is a `--space-N` token multiplied by `--density`.
- **Fully typed.** The components are written in TypeScript and every props type is exported.

## Components

| Group        | Components                                                                                                                      |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| General      | Button (with a loading state), ButtonGroup, SplitButton, Layout (Segment, Row, Container), Divider, Tag (count, closable)       |
| Form         | Input (addons, prefix/suffix, Kbd hints), Textarea, Checkbox, Radio, Switch, Dropdown, Slider, Calendar, DatePicker             |
| Navigation   | TabBar, Menu, Breadcrumbs, Pagination, Accordion                                                                                |
| Feedback     | Modal, Drawer, Notice, Message, Progress, Shimmer, Tooltip                                                                      |
| Data display | Table, Excel (an editable sheet with clipboard support), Grid (sorting, filtering, selection, pinned columns, infinite loading) |

Table, Excel and Grid are built on react-virtualized and stay smooth with millions of rows. The docs include a stress test that runs in your browser.

## Theming

Theme, colour scheme, size and density are attributes, so they can be set on the page or on any one region:

```html
<body data-theme="basic" data-scheme="auto">
  <div id="app" data-size="md" data-density="compact">…</div>
</body>
```

- **Themes:** several built-in themes, or your own made from CSS variables (`--tint-color`, `--bg-color`, `--radius`, …). The docs have a theme builder that writes the CSS for you.
- **Scheme:** `light`, `dark` or `auto` (follows the OS).
- **Sizes:** ten text sizes, from 11px to 20px.
- **Densities:** `spacious`, `comfortable`, `compact` (the default), `dense`, `tight`. By design, `dense` caps corner radius and `tight` makes every corner square.
- **Language:** components that have built-in text follow `<LocaleProvider locale="en" | "zh-TW" | "ja">`.

## Installation

```bash
npm install basis104   # or: pnpm add basis104 / yarn add basis104 / bun add basis104
```

React 19 and react-dom 19 are peer dependencies. The package ships ES modules, one file per component so your bundler keeps only what you import, with TypeScript declarations and one minified stylesheet. The docs have an [Installation](https://basis104.vercel.app/#/installation) page that starts a new project with Vite.

## Usage

Import the stylesheet once, set the attributes, and use the components:

```tsx
// main.tsx
import 'basis104/basis104.css';

document.body.dataset.theme = 'basic';
document.body.dataset.scheme = 'auto'; // light, dark or auto (follows the OS)

// App.tsx
import { Button, LocaleProvider, NoticeHost, notice } from 'basis104';

export default function App() {
  return (
    <LocaleProvider locale="zh-TW">
      <div data-size="md" data-density="compact">
        {/* Busy until the Promise settles. */}
        <Button
          label="Save"
          onClick={() => save().then(() => notice.success('Saved.'))}
        />
        <NoticeHost />
      </div>
    </LocaleProvider>
  );
}
```

To change the styles at the source, use the Sass files instead of the CSS file, in this order:

```scss
@use 'basis104/scss/theme.scss';
@use 'basis104/scss/size.scss';
@use 'basis104/scss/common.scss';
@use 'basis104/scss/grid.scss';
@use 'basis104/scss/custom.scss';
```

The components run in the browser. Grid, Table and Excel measure the page, so do not render them on the server.

## Development

CI builds with Node.js 22.

```bash
npm install
npm start           # docs site at http://localhost:3000
npm run build       # docs site, production build into dist/
npm run build:lib   # the npm package into lib/
npm run typecheck
npm run lint
```

| Path                    | Contents                                           |
| ----------------------- | -------------------------------------------------- |
| `src/components/`       | The library's components                           |
| `src/constants/styles/` | Themes, sizes, density and component styles (Sass) |
| `src/app/`              | The docs site                                      |
| `scripts/build-lib.mjs` | Builds the npm package                             |

## Deployment

Every push to `main` deploys the docs in two places:

- **Vercel** builds the site with `npm run build` and serves `dist/`. The settings are in `vercel.json`.
- **GitHub Pages:** the `Deploy docs to GitHub Pages` workflow builds the site and publishes it to the `gh-pages` branch.

## Publishing

`npm publish` runs the type check, the lint and `npm run build:lib` first (`prepublishOnly`). Only `lib/` goes into the package.

## The name

> #### オリアナ=トムソン
>
> #### 魔法名は『礎を担いし者(Basis104)』

The name comes from Oriana Thomson's magic name, _Basis104_, in _A Certain Magical Index_. She is a magician who focuses on the basics yet can do everything: "the one who bears the foundation". A UI library should be like that too.

## License

MIT
