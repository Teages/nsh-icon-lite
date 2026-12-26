import type { StyleProp, ViewStyle } from 'nsh'

/**
 * Default icon width and height in points, matching `native-shell/nsh-icon`.
 */
export const DEFAULT_ICON_SIZE = 16

/**
 * An Iconify icon object (`@iconify-icons/*` default export or `@iconify/utils`
 * `getIconData()` output). Structurally compatible with `@iconify/types`
 * without requiring an npm dependency in this nshm.
 */
export interface IconifyIcon {
  body: string
  left?: number
  top?: number
  width?: number
  height?: number
  /** Quarter turns clockwise (0–3). */
  rotate?: number
  hFlip?: boolean
  vFlip?: boolean
}

/**
 * Supported icon sources:
 * - An {@link IconifyIcon} object (e.g. `import home from "@iconify-icons/material-symbols/home"`)
 * - Raw `<svg ...>...</svg>` markup
 * - A `data:image/svg+xml,...` URI (percent-encoded or base64)
 */
export type IconInput = IconifyIcon | string

/**
 * Props for `<Icon>`. Aligned with `native-shell/nsh-icon` so apps can
 * migrate between `nsh-icon-lite` and `nsh-icon` with minimal changes.
 */
export interface IconProps {
  /** Icon content: an Iconify icon object, raw SVG markup, or `data:image/svg+xml` URI. */
  icon: IconInput
  /** Width and height in points. Defaults to 16pt (via `w-4 h-4 shrink-0`, overridable by `size`, `class`, or `style`). */
  size?: number
  /** Overrides stroke width in the icon's `viewBox` units (useful for stroked sets like Lucide/Tabler). */
  strokeWidth?: number
  /** Accessible label for standalone meaningful icons; when omitted, the icon is decorative and hidden from screen readers. */
  label?: string
  /** Tailwind classes applied to the root `<Canvas>` / `<Image>` element (e.g. `"text-primary"` or `"w-6 h-6"`). */
  class?: string
  /** Conditional Tailwind classes. */
  classList?: Record<string, boolean | null | undefined>
  /** Inline style overrides. */
  style?: StyleProp<ViewStyle>
  /** Identifier for UI tests. */
  testID?: string
  /** Native view identifier. */
  nativeID?: string
}

/** 2D affine transform matrix `[a, b, c, d, e, f]` matching `CanvasRenderingContext2D.transform`. */
export type Matrix2D = readonly [number, number, number, number, number, number]

export interface ViewBox {
  x: number
  y: number
  width: number
  height: number
}

export interface AspectRatio {
  alignX: 'min' | 'mid' | 'max' | null
  alignY: 'min' | 'mid' | 'max' | null
  meetOrSlice: 'meet' | 'slice'
}

export type LineCap = 'butt' | 'round' | 'square'
export type LineJoin = 'miter' | 'round' | 'bevel'
export type FillRule = 'nonzero' | 'evenodd'

export type VectorShape
  = | { kind: 'path', d: string }
    | { kind: 'rect', x: number, y: number, width: number, height: number, rx: number, ry: number }
    | { kind: 'circle', cx: number, cy: number, r: number }
    | { kind: 'ellipse', cx: number, cy: number, rx: number, ry: number }
    | { kind: 'line', x1: number, y1: number, x2: number, y2: number }
    | { kind: 'poly', points: readonly number[], closed: boolean }

export interface VectorDrawCommand {
  shape: VectorShape
  /** Accumulated affine transform from root `<svg>` to this shape (identity when omitted). */
  transform?: Matrix2D
  /** Resolved fill color (`"currentColor"`, CSS color string) or `null` when `fill="none"`. */
  fill: string | null
  fillRule: FillRule
  fillOpacity: number
  /** Resolved stroke color (`"currentColor"`, CSS color string) or `null` when `stroke="none"`. */
  stroke: string | null
  strokeWidth: number
  /** Whether the SVG explicitly specified `stroke-width` on this shape or an ancestor. */
  hasExplicitStrokeWidth: boolean
  strokeLinecap: LineCap
  strokeLinejoin: LineJoin
  strokeMiterlimit: number
  strokeDasharray: readonly number[] | null
  strokeDashoffset: number
  strokeOpacity: number
  /** Effective cumulative opacity (`opacity` multiplied across ancestors). */
  opacity: number
}

export interface VectorIcon {
  viewBox: ViewBox
  aspectRatio: AspectRatio
  commands: readonly VectorDrawCommand[]
}

export type IconResolveResult
  = | {
    mode: 'canvas'
    vector: VectorIcon
    /** Canonical SVG document string (useful for diagnostics/testing). */
    svg: string
  }
  | {
    mode: 'image'
    /** Canonical SVG document string. */
    svg: string
    /** Reason the SVG fell back from Canvas vector rendering to `<Image>`. */
    reason: string
    /** Stable key for deduplicating fallback warnings. */
    warningKey: string
    /** Whether the SVG uses `currentColor` exclusively (safe to apply `tintColor: "currentColor"`): no paint of another color, as what a `<mask>` or `<clipPath>` holds only says where to cut. */
    monochromeCurrentColor: boolean
  }
