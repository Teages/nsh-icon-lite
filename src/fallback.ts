/**
 * What the raster fallback needs: one warning per icon when an SVG cannot be
 * drawn by the Canvas, and the SVG prepared for `<Image>`.
 */
import { tagEnd } from './svg-parser'

let warningsEnabled = true

/** The icons warned about, by `warningKey`. */
const warned = new Set<string>()

/** Whether an SVG the Canvas cannot draw is reported with a `console.warn` (`true`). */
export function setFallbackWarning(enabled: boolean): void {
  warningsEnabled = enabled
}

export function isFallbackWarningEnabled(): boolean {
  return warningsEnabled
}

/** Forgets the icons warned about, so each is reported again. */
export function resetFallbackWarnings(): void {
  warned.clear()
}

/**
 * Reports once that an icon falls back to `<Image>`, for its `warningKey`:
 * the `reason`, and what to do about it.
 */
export function warnFallbackOnce(warningKey: string, reason: string): void {
  if (!warningsEnabled || warned.has(warningKey)) {
    return
  }
  warned.add(warningKey)
  console.warn(
    `[nsh-icon-lite] ${reason}. The icon is drawn by <Image> from its SVG instead of a <Canvas>. `
    + 'Use native-shell/nsh-icon for full native vector SVG rendering, or call setFallbackWarning(false) to silence this.',
  )
}

const TAG_NAME = /^<([a-z][\w:.-]*)/i
const STROKE_WIDTH_ATTRIBUTE = /(\sstroke-width\s*=\s*)(?:"[^"]*"|'[^']*'|[^\s"'>]+)/g
const STROKE_WIDTH_PROPERTY = /(stroke-width\s*:)[^;}"]*/g
const STYLE_ATTRIBUTE = /(\sstyle\s*=\s*)(["'])([\s\S]*?)\2/g
const STYLE_ATTRIBUTE_VALUE = /\sstyle\s*=\s*(["'])([\s\S]*?)\1/
const STROKE_WIDTH_IN_ATTRIBUTES = /\sstroke-width\s*=/
const STROKE_WIDTH_IN_STYLE = /stroke-width\s*:/
const STROKE_ATTRIBUTE = /\sstroke\s*=\s*(?:"(?!none")[^"]*"|'(?!none')[^']*'|(?!none\b)[^\s"'>]+)/i
const STROKE_PROPERTY = /(?:^|;)\s*stroke\s*:\s*(?!none\b)[^;"]/i

/**
 * `svg` with every stroke `strokeWidth` user units wide, for an icon of a
 * stroked set: each `stroke-width` is replaced, and an element that strokes
 * without saying how wide is given one. A `strokeWidth` that is not positive
 * leaves `svg` as it is.
 */
export function rewriteStrokeWidth(svg: string, strokeWidth: number): string {
  if (!(strokeWidth > 0)) {
    return svg
  }
  let out = ''
  let changed = false
  let i = 0
  while (i < svg.length) {
    const lt = svg.indexOf('<', i)
    const gt = lt < 0
      ? -1
      : tagEnd(svg, lt)
    if (gt < 0) {
      out += svg.slice(i)
      break
    }
    const tag = rewriteTag(svg.slice(lt, gt), strokeWidth)
    changed = changed || tag !== svg.slice(lt, gt)
    out += svg.slice(i, lt) + tag
    i = gt
  }
  return changed ? out : svg
}

/** A start tag with its stroke widths replaced; other tags as they are. */
function rewriteTag(tag: string, strokeWidth: number): string {
  const name = TAG_NAME.exec(tag)?.[1]
  if (name === undefined) {
    return tag
  }
  const body = tag.slice(1 + name.length, tag.length - 1)
  const selfClosing = /\/\s*$/.test(body)
  const attrs = selfClosing
    ? body.replace(/\s*\/\s*$/, '')
    : body
  let next = attrs.replace(STROKE_WIDTH_ATTRIBUTE, `$1"${strokeWidth}"`)
  next = next.replace(STYLE_ATTRIBUTE, (style: string, lead: string, quote: string, css: string) => {
    const rewritten = css.replace(STROKE_WIDTH_PROPERTY, `$1${strokeWidth}`)
    return rewritten === css
      ? style
      : `${lead}${quote}${rewritten}${quote}`
  })
  if (next === attrs) {
    // A stroke inherits its width: an element that strokes without a width of its own takes the override.
    const css = STYLE_ATTRIBUTE_VALUE.exec(attrs)?.[2] ?? ''
    if (STROKE_WIDTH_IN_ATTRIBUTES.test(attrs) || STROKE_WIDTH_IN_STYLE.test(css)) {
      return tag
    }
    if (!STROKE_ATTRIBUTE.test(attrs) && !STROKE_PROPERTY.test(css)) {
      return tag
    }
    next += ` stroke-width="${strokeWidth}"`
  }
  return `<${name}${next}${selfClosing ? '/' : ''}>`
}

/** `svg` as the `data:` URI an `<Image>` shows. */
export function toSvgDataUri(svg: string): string {
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}
