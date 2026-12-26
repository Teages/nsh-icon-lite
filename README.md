# nsh-icon-lite

A pure-TSX alternative to [`native-shell/nsh-icon`](https://github.com/native-shell/nsh-icon) for using SVG icons in [Native Shell (NSH)](https://nsh.dev) apps without a Rust toolchain.

`<Icon>` draws standard SVG shapes as vectors on `<Canvas>` (`Path2D`) with native `currentColor` inheritance, and falls back to `<Image>` for complex SVGs (gradients, masks, filters, text). Requires NSH `>= 0.11`.

## Install

```sh
nsh add github:Teages/nsh-icon-lite
```

## Usage

Works with per-icon [`@iconify-icons/*`](https://icon-sets.iconify.design/) packages (recommended for tree-shaking; avoid importing whole-set `@iconify-json/*` packages at runtime), raw `<svg>` strings, or `data:image/svg+xml` URIs:

```sh
pnpm add @iconify-icons/material-symbols @iconify-icons/lucide
```

```tsx
import search from '@iconify-icons/lucide/search'
import home from '@iconify-icons/material-symbols/home'
import { mount, Text, View } from 'nsh'
import { Icon } from 'nsh-icon-lite'

function App() {
  return (
    <View class="flex-1 flex-row items-center gap-2 bg-background text-foreground">
      <Icon icon={home} />
      <Icon icon={search} size={20} strokeWidth={1.75} label="Search" class="text-primary" />
      <Text class="text-sm">Home</Text>
    </View>
  )
}

mount(App)
```

Icons inherit text color (`currentColor`) from their own `text-*` class or an ancestor `<View>`.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `IconifyIcon \| string` | required | Iconify icon object, raw `<svg>` string, or `data:image/svg+xml` URI |
| `size` | `number` | `16` | Width and height in points (aligned with `nsh-icon`) |
| `strokeWidth` | `number` | from SVG | Stroke width override in `viewBox` units |
| `label` | `string` | — | Screen-reader label; omitted marks the icon decorative |
| `class`, `classList`, `style` | — | `w-4 h-4 shrink-0` | Standard styling; `class` sizing (e.g. `w-6 h-6`) overrides the 16pt default when `size` is unset |
| `testID`, `nativeID` | `string` | — | Test and native view identifiers |

## Fallback & warnings

SVGs using features outside the `<Canvas>` subset (`<defs>`, gradients, `<mask>`, `<clipPath>`, `<filter>`, `<use>`, `<pattern>`, `<style>`, `<text>`, animation, or malformed XML) automatically fall back to `<Image>` and log a deduplicated `console.warn` once per icon.

To silence warnings globally:

```tsx
import { setFallbackWarning } from 'nsh-icon-lite'

setFallbackWarning(false)
```

If your app relies heavily on complex SVGs and needs full native vector rendering, switch to [`native-shell/nsh-icon`](https://github.com/native-shell/nsh-icon).

## License

[MIT](./LICENSE)
