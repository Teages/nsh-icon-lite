# nsh-icon-lite

SVG icons for [Native Shell (NSH)](https://nsh.dev) apps, as a [TSX nshm](https://nsh.dev/docs/nshm#a-tsx-nshm): `<Icon>` draws an icon on a
`<Canvas>` from the SVG itself, so it takes the text color around it and stays sharp at any size. No Rust toolchain, no asset and no
dependency: the SVG's shapes are parsed in TSX and replayed with the Canvas 2D API. What that does not cover (gradients, masks, filters,
text) falls back to `<Image>` from the same SVG, with a warning that says why.

It is the lighter counterpart of [`native-shell/nsh-icon`](https://github.com/native-shell/nsh-icon): the same props (`icon`, `size`,
`strokeWidth`, `label`, `class`), no icon sets and no Rust, and a Canvas where `nsh-icon` has a native SVG renderer.

## Use it from an app

While it is a local directory, an app installs it as it is:

```sh
nsh add --path ../nsh-icon-lite
```

From Git, an app takes a version tag (`v0.1.0` or `0.1.0`), or a branch or commit with `--rev`:

```sh
nsh add github:<owner>/nsh-icon-lite
```

Then draw icons. `icon` is an Iconify icon object, SVG markup, or a `data:image/svg+xml` URI:

```tsx
import { mount, Text, View } from 'nsh'
import { Icon } from 'nsh-icon-lite'

// An icon of an Iconify JSON set, as `@iconify-json/material-symbols` lists it.
const home = {
  body: '<path fill="currentColor" d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>',
  width: 24,
  height: 24,
}

const heart = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M12 21s-8-4.5-8-11a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.5-8 11-8 11z"/></svg>'

function App() {
  return (
    <View class="flex-1 flex-row items-center gap-2 bg-background">
      <Icon icon={home} />
      <Icon icon={heart} size={20} label="Favorites" class="text-destructive" />
      <Text class="text-sm">Home</Text>
    </View>
  )
}

mount(App)
```

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `icon` | `IconifyIcon` \| `string` | required | An Iconify icon object, SVG markup, or a `data:image/svg+xml` URI (percent-encoded or base64) |
| `size` | `number` | `16` | Width and height in points, as an inline style |
| `strokeWidth` | `number` | the SVG's | Line width in the icon's `viewBox` units, for a stroked icon (Lucide, Tabler outline, Heroicons outline) |
| `label` | `string` | none | What screen readers say. Without it the icon is decorative and hidden from them |
| `class`, `classList`, `style` | | `w-4 h-4 shrink-0` | Tailwind classes and inline style, as on any view; a `class` later than the defaults overrides them (`class="w-6 h-6"`) |
| `testID`, `nativeID` | `string` | none | For UI tests, and for the native view's identifier |

The color is the text color: tint an icon with a `text-*` class on it or on a view around it. `currentColor` in the SVG is that color.

## What the Canvas draws

An SVG of plain shapes: `<svg>` (`viewBox`, `preserveAspectRatio`), `<g>`, `<path>`, `<rect>` (rounded, with elliptical corners too),
`<circle>`, `<ellipse>`, `<line>`, `<polyline>` and `<polygon>`, with their `transform`s, the inherited presentation attributes and inline
`style` (`fill`, `fill-rule`, `fill-opacity`, the `stroke-*` properties, `opacity`, `color`, `display`, `visibility`). `<title>`, `<desc>` and
`<metadata>` are ignored. Of the Iconify sets checked (`@iconify-json` 1.2.x), every icon of Lucide, Remix Icon and Simple Icons draws on the
Canvas, as do 6018 of Tabler's 6021 and 2679 of Carbon's 2688; the rest hold a `<defs>`.

Everything else falls back to `<Image>`: `<defs>`, gradients, `<use>`, `<clipPath>`, `<mask>`, `<filter>`, `<pattern>`, `<style>`, `<text>`,
animation, `url(#…)` paints, `vector-effect`, a nested `<svg>`, or malformed XML. The image is contained in the icon's box and tinted with
the text color when the SVG paints with `currentColor` and no other color. Each icon is reported once per reason in the console:

```text
warn [nsh-icon-lite] unsupported element <defs>. The icon is drawn by <Image> from its SVG instead of a <Canvas>. Use native-shell/nsh-icon for full native vector SVG rendering, or call setFallbackWarning(false) to silence this.
```

```tsx
import { isFallbackWarningEnabled, resetFallbackWarnings, setFallbackWarning } from 'nsh-icon-lite'

setFallbackWarning(false) // no warnings
isFallbackWarningEnabled() // false
resetFallbackWarnings() // report every icon again
```

For any SVG rendered natively as vectors, gradients and filters included, use `native-shell/nsh-icon`.

## Resolve an icon

`resolveIcon(icon)` is what `<Icon>` calls, cached per SVG document. It returns `mode: 'canvas'` with the `VectorIcon` the Canvas replays
(`viewBox`, `aspectRatio`, and a `VectorDrawCommand` per shape with its transform, paints and stroke), or `mode: 'image'` with the canonical
SVG, the `reason`, a `warningKey` per icon and reason, and `monochromeCurrentColor`. `iconifyToSvg(icon)` builds an Iconify icon's SVG
document, with its rotation and flips as a transform group; `decodeSvgDataUri(uri)` decodes a `data:image/svg+xml` URI.

## Layout

```text
nsh.json                     the manifest: name, version, the TSX it exports ("nsh": ">=0.11")
src/index.tsx                <Icon>, and the exports
src/svg-parser.ts            SVG to draw commands, the fallback and its reasons; iconifyToSvg, decodeSvgDataUri, resolveIcon
src/canvas-renderer.ts       drawVectorIcon: the commands on a CanvasRenderingContext2D
src/fallback.ts              the warnings, the stroke-width rewrite and the data: URI
src/types.ts                 the props, the Iconify icon and the draw commands
playground/                  a TSX app showing each kind of icon, wired to this package by path
```

## Check and build

The TSX is checked where it runs, in an app: `playground/` is that app. There is no Rust to build, and no step before `nsh check`.

```sh
cd playground
nsh check      # the only type check, of the app and this nshm's TSX
nsh build      # bundles the app and this nshm's TSX into .nsh/out
nsh test       # App.test.tsx: the parser, the warnings, and the app mounted headless
nsh run        # shows it on this machine, with hot updates on save
```

CI does the same from a clean checkout, and installs the package into a fresh `nsh init --template ts` app outside the repository
(`nsh add --path …`) with no Rust toolchain on the runner, which proves it needs none.

## Lint

The TSX is linted with ESLint and `@antfu/eslint-config`'s flat config (`eslint.config.js`). The config covers the other files it knows
too: the code blocks in this README, `nsh.json`, `package.json` and the workflow.

```sh
pnpm install   # once; its `prepare` step is `nsh check playground`, so it needs nsh
pnpm lint      # src/, playground/, and the rest
pnpm fmt       # the same, fixing what it can
```

CI runs `pnpm install --frozen-lockfile` and `pnpm lint` with the Node and pnpm versions `package.json` asks for, after installing nsh for
`prepare`.

## Playground

`playground/` is this nshm's development app: a TSX app made with `nsh init playground --template ts`, whose `App.tsx` draws an Iconify
object at the default 16pt, with a `size`, with `class="w-8 h-8 text-primary"`, a stroked Lucide SVG at two stroke widths, an SVG mixing
`currentColor` with a color, `data:image/svg+xml` URIs (percent-encoded and base64), and a gradient that `<Image>` draws, with a button that
switches the fallback warnings off and on. Its `App.test.tsx` covers the parser and the warnings, then opens the app.

No setup step is needed, and none is hidden in a local file: `playground/nsh.json` lists `{ "nsh-icon-lite": { "path": ".." } }` and
`playground/nsh.lock` pins the same `"path": ".."`, both committed. A path is recorded as it was given and read relative to the app's
`nsh.json`, so the pair stays true in a clone anywhere on disk. If the entry is ever removed, `nsh add --path ..` inside `playground/` writes
it again; commit `playground/nsh.lock` with it.

`nsh` writes the playground's generated files to `playground/.nsh/`, which is ignored.

## Versions

An nshm ships its own schedule: bump the version for every change an app can notice. A TSX nshm's code is part of the app's bundle, so it
must stay inside this repository, and its files do not reach outside it. Bump `version` in `nsh.json`, then tag it:
`git tag v0.1.0 && git push --tags`. The tag's version must be the one `nsh.json` says, and apps take it with
`nsh add github:<owner>/nsh-icon-lite`.

## Docs

- [nshm](https://nsh.dev/docs/nshm): what an nshm is, installing one, the lock file, dependencies, publishing, and
  [A TSX nshm](https://nsh.dev/docs/nshm#a-tsx-nshm).
- [Canvas](https://nsh.dev/elements/canvas.md): the 2D context `<Canvas draw>` gets, `Path2D` and `currentColor`.
- [Image](https://nsh.dev/elements/image.md): SVG images, `tintColor`, `objectFit` and `data:` URIs.
- [Accessibility](https://nsh.dev/docs/accessibility.md): `accessible`, `role`, `accessibilityLabel` and `accessibilityElementsHidden`.
- [CLI](https://nsh.dev/docs/cli): `nsh add`, `nsh check`, `nsh build`, `nsh test`.

## License

Published under [MIT License](./LICENSE).
