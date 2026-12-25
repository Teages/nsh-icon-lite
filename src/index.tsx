/**
 * `nsh-icon-lite`: an `<Icon>` for SVG icons, drawn by a `<Canvas>` from the
 * SVG subset `./svg-parser` reads (shapes, groups, transforms, paints), so it
 * takes the text color around it and scales sharply with no asset; and by
 * `<Image>` from the SVG for anything else (gradients, masks, filters, text),
 * with a warning that says why.
 */
import type { IconProps, IconResolveResult } from './types'
import { Canvas, computed, effect, Image } from 'nsh'
import { drawVectorIcon } from './canvas-renderer'
import { rewriteStrokeWidth, toSvgDataUri, warnFallbackOnce } from './fallback'
import { resolveIcon } from './svg-parser'

export {
  isFallbackWarningEnabled,
  resetFallbackWarnings,
  rewriteStrokeWidth,
  setFallbackWarning,
  toSvgDataUri,
  warnFallbackOnce,
} from './fallback'
export { decodeSvgDataUri, iconifyToSvg, resolveIcon } from './svg-parser'

export { DEFAULT_ICON_SIZE } from './types'
export type {
  AspectRatio,
  FillRule,
  IconifyIcon,
  IconInput,
  IconProps,
  IconResolveResult,
  LineCap,
  LineJoin,
  Matrix2D,
  VectorDrawCommand,
  VectorIcon,
  VectorShape,
  ViewBox,
} from './types'

type ImageIcon = Extract<IconResolveResult, { mode: 'image' }>

/**
 * An icon, 16pt by default, in the text color around it.
 *
 * `icon` is an Iconify icon object, SVG markup or a `data:image/svg+xml` URI.
 * Plain shapes are drawn by a `<Canvas>` (the color is the text color, as
 * `text-*` classes and `currentColor` give it); anything else falls back to
 * `<Image>` from the SVG, tinted when the SVG uses `currentColor` alone.
 * Without a `label` the icon is decorative and hidden from screen readers.
 *
 * Props are read where they are used, so they stay live.
 */
export function Icon(props: IconProps) {
  const resolved = computed(() => resolveIcon(props.icon))
  const image = computed<ImageIcon | null>(() => {
    const result = resolved()
    return result.mode === 'image'
      ? result
      : null
  })
  effect(() => {
    const result = image()
    if (result !== null) {
      warnFallbackOnce(result.warningKey, result.reason)
    }
  })
  return (
    <If
      when={image() === null}
      else={(
        <Image
          testID={props.testID}
          nativeID={props.nativeID}
          class={`w-4 h-4 shrink-0 ${props.class ?? ''}`}
          classList={props.classList}
          src={imageSource(image(), props.strokeWidth)}
          fadeDuration={0}
          style={[
            { objectFit: 'contain' },
            image()?.monochromeCurrentColor
              ? { tintColor: 'currentColor' }
              : null,
            sizeStyle(props.size),
            props.style,
          ]}
          accessible={Boolean(props.label)}
          accessibilityElementsHidden={!props.label}
          role="image"
          accessibilityLabel={props.label ?? ''}
        />
      )}
    >
      {() => (
        <Canvas
          testID={props.testID}
          nativeID={props.nativeID}
          class={`w-4 h-4 shrink-0 ${props.class ?? ''}`}
          classList={props.classList}
          style={[
            sizeStyle(props.size),
            props.style,
          ]}
          accessible={Boolean(props.label)}
          accessibilityElementsHidden={!props.label}
          role="image"
          accessibilityLabel={props.label ?? ''}
          draw={(cx, { width, height }) => {
            const result = resolved()
            if (result.mode === 'canvas') {
              drawVectorIcon(cx, result.vector, width, height, props.strokeWidth)
            }
          }}
        />
      )}
    </If>
  )
}

/** `{ width, height }` for an explicit `size`; the default size comes from the classes. */
function sizeStyle(size: number | undefined): { width: number, height: number } | null {
  return size === undefined
    ? null
    : { width: size, height: size }
}

/** What `<Image>` shows for an icon the Canvas cannot draw. */
function imageSource(image: ImageIcon | null, strokeWidth: number | undefined): string {
  if (image === null) {
    return ''
  }
  // A `data:` URI that is not an SVG document (or does not decode) is shown as it is.
  if (/^data:/i.test(image.svg)) {
    return image.svg
  }
  const svg = strokeWidth === undefined
    ? image.svg
    : rewriteStrokeWidth(image.svg, strokeWidth)
  return toSvgDataUri(svg)
}
