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

An SVG of plain shapes: `<svg>` (`viewBox` wherever its corner is, `preserveAspectRatio`), `<g>`, `<path>`, `<rect>` (rounded, with elliptical
corners too), `<circle>`, `<ellipse>`, `<line>`, `<polyline>` and `<polygon>`, with their `transform`s, the inherited presentation attributes and
inline `style` (`fill`, `fill-rule`, `fill-opacity`, the `stroke-*` properties, `opacity`, `color`, `display`, `visibility`). `<title>`, `<desc>` and
`<metadata>` are ignored. `opacity` on a `<g>` reaches each shape in it, as the Canvas has no layer for a group: where shapes of one translucent
group overlap, the overlap is a little darker than an `<svg>` renderer shows it. Of the 19 Iconify sets checked (`@iconify-json` 1.2.x, 74 944
icons), 68 339 draw on the Canvas: every icon of Material Symbols, Lucide, Heroicons Outline, Phosphor, MDI, Remix Icon, Simple Icons and File
Icons, 7074 of Tabler's 7077 and 2780 of Carbon's 2789 (the rest hold a `<defs>`). The sets that mostly do not are the emoji and logo sets, which
paint with gradients, masks and filters: Fluent Emoji, Noto, Logos and VS Code Icons.

Everything else falls back to `<Image>`: `<defs>`, gradients, `<use>`, `<clipPath>`, `<mask>`, `<filter>`, `<pattern>`, `<style>`, `<text>`,
animation, `url(#…)` paints, `vector-effect`, a nested `<svg>`, or malformed XML. The document `<Image>` gets says its namespaces: the SVG one,
and XLink's when the markup names by `xlink:` (as the `noto` and `logos` bodies do) without declaring it. The image is contained in the icon's box
and tinted with the text color when the SVG paints with `currentColor` and no other color: what a `<mask>` or `<clipPath>` holds does not count, as
it only says where to cut. Each icon is reported once per reason in the console:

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
SVG (the document `<Image>` shows: no prolog, its namespaces made explicit), the `reason`, a `warningKey` per icon and reason, and
`monochromeCurrentColor`. `iconifyToSvg(icon)` builds an Iconify icon's SVG document, with its rotation and flips as a transform group;
`decodeSvgDataUri(uri)` decodes a `data:image/svg+xml` URI.

## Layout

```text
nsh.json                     the manifest: name, version, the TSX it exports ("nsh": ">=0.11")
src/index.tsx                <Icon>, and the exports
src/svg-parser.ts            SVG to draw commands, the fallback and its reasons; iconifyToSvg, decodeSvgDataUri, resolveIcon
src/canvas-renderer.ts       drawVectorIcon: the commands on a CanvasRenderingContext2D
src/fallback.ts              the warnings, the stroke-width rewrite and the data: URI
src/types.ts                 the props, the Iconify icon and the draw commands
playground/                  a TSX app showing each kind of icon, wired to this package by path
tests/                       the test suite, a TSX app of its own, wired to this package by path the same way
tests/App.tsx                the suite's app entry: `nsh check tests` and `nsh test tests` need one, and no test opens it
tests/helpers.ts             what the suites share: the resolve helpers, the layout-tree lookups, the picture a target that draws takes
tests/parser.test.tsx        the SVG subset: Iconify icons, data: URIs, shapes, transforms, inheritance, viewBox, and what falls back
tests/fallback.test.tsx      the warnings, the stroke-width rewrite and the data: URI of the <Image> fallback
tests/icon.test.tsx          the mounted <Icon>, in tests/fixtures/IconApp.tsx
tests/playground.test.tsx    the playground, opened from the suite
tests/corpus-common.test.tsx real icons of the common sets, mounted in tests/fixtures/CorpusApp.tsx
tests/corpus-tricky*.test.tsx the tricky ones: syntax, boxes, transforms, colors, what is beyond the Canvas, malformed input
tests/fixtures/              the corpora as data (corpus-*.ts) and the apps the suites open, each an app of its own
```

## Check and build

The TSX is checked where it runs, in an app: `playground/` is that app, and so is `tests/`. There is no Rust to build, and no step before
`nsh check`.

```sh
nsh check playground           # the type check, of the playground app and this nshm's TSX
nsh check tests                # the same, of the test suite, which imports this nshm by path
cd playground && nsh build     # bundles the app and this nshm's TSX into .nsh/out
nsh test tests                 # the whole suite, headless: the parser, the component, and every corpus icon mounted
nsh test tests --target macos  # the same on the macOS host, where the pixels are read too
cd playground && nsh run       # shows the playground on this machine, with hot updates on save
```

CI does the same from a clean checkout: `nsh check` and `nsh build` in `playground/`, `nsh check tests && nsh test tests` in the suite, with no
Rust toolchain on the runner. It also installs the package into a fresh `nsh init --template ts` app outside the repository
(`nsh add --path …`), which proves it needs none.

## Lint

The TSX is linted with ESLint and `@antfu/eslint-config`'s flat config (`eslint.config.js`). The config covers the other files it knows
too: the code blocks in this README, `nsh.json`, `package.json` and the workflow.

```sh
pnpm install   # once; its `prepare` step is `nsh check playground && nsh check tests`, so it needs nsh
pnpm lint      # src/, playground/, tests/, and the rest
pnpm fmt       # the same, fixing what it can
```

CI runs `pnpm install --frozen-lockfile` and `pnpm lint` with the Node and pnpm versions `package.json` asks for, after installing nsh for
`prepare`.

## Playground

`playground/` is this nshm's development app: a TSX app made with `nsh init playground --template ts`, whose `App.tsx` draws an Iconify
object at the default 16pt, with a `size`, with `class="w-8 h-8 text-primary"`, a stroked Lucide SVG at two stroke widths, an SVG mixing
`currentColor` with a color, `data:image/svg+xml` URIs (percent-encoded and base64), and a gradient that `<Image>` draws, with a button that
switches the fallback warnings off and on. The suite opens it as well (`tests/playground.test.tsx`), so it stays exercised.

No setup step is needed, and none is hidden in a local file: `playground/nsh.json` lists `{ "nsh-icon-lite": { "path": ".." } }` and
`playground/nsh.lock` pins the same `"path": ".."`, both committed. A path is recorded as it was given and read relative to the app's
`nsh.json`, so the pair stays true in a clone anywhere on disk. If the entry is ever removed, `nsh add --path ..` inside `playground/` writes
it again; commit `playground/nsh.lock` with it.

`nsh` writes the playground's generated files to `playground/.nsh/`, which is ignored.

## Tests

`tests/` is the suite, a TSX app of its own made the same way (`nsh init tests --template ts`). `tests/nsh.json` lists the same
`{ "nsh-icon-lite": { "path": ".." } }` and `tests/nsh.lock` pins the same `"path": ".."`, both committed, so the tests import the real
`'nsh-icon-lite'` package boundary, never `../src`. It needs nothing but nsh: no Rust, no Node package, no network. `nsh` writes its generated
files to `tests/.nsh/`, which is ignored.

- `parser.test.tsx` and `fallback.test.tsx`: the SVG subset the Canvas draws, read command by command (shapes, transforms, paints and their
  inheritance, `viewBox` and `preserveAspectRatio`, Iconify flips and turns, `data:` URIs), every reason an icon falls back to `<Image>` for, the
  warnings, and the stroke-width rewrite.
- `icon.test.tsx`: the mounted `<Icon>` in `tests/fixtures/IconApp.tsx`: its 16pt default, the `size`, `class` and `style` overrides, the Canvas
  and the `<Image>`, the accessibility label, and an `icon` prop that swaps between the two at run time.
- `corpus-common.test.tsx`: 55 real icons sampled verbatim from pinned releases of Material Symbols, Lucide, Heroicons, Tabler, Phosphor (regular
  and duotone), Remix Icon and Simple Icons, as Iconify objects, raw `<svg>` files and `data:` URIs (`tests/fixtures/corpus-common.ts`). Each
  resolves to the Canvas with the properties its source gives it, and mounts in `tests/fixtures/CorpusApp.tsx`.
- `corpus-tricky.test.tsx`: the gnarly cases. Path data as icon sets write it in their rare moments (arc flags run into the coordinates,
  exponents, implicit repeats); holes by `evenodd`; boxes off the origin and off the square; transforms five deep; every color syntax; and what is
  beyond the Canvas (masks, clip paths, gradients, filters, `<use>`, patterns, CSS, text, animation), with the input that is no icon at all.
  Every one is mounted, on the Canvas or as an `<Image>` (`tests/fixtures/TrickyApp.tsx`); the real-world half is sampled from upstream sets the
  way the common corpus is (`tests/fixtures/corpus-tricky-real.ts`).

On a target that draws, the pixels are read too: `nsh test tests --target macos` renders each corpus app with Core Graphics and checks every
icon's picture, point by point where the math says (a hole by `evenodd`, a box letterboxed by `meet` and cropped by `slice`, dashes and their
offset, eight color syntaxes, a tinted mask). That is where the tricky corpus earned its name: it found a `viewBox` off the origin clipped away, a
mask's own colors keeping an icon from the text color, and a document naming by `xlink:` without saying where the name is from, which the renderer
rejected. Headless, the same tests mount every icon and run native `Path2D` on every path, and leave the pixels to a target that draws.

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
