/**
 * SVG to vector draw commands for `<Canvas>`, with no dependency: the SVG
 * subset that icons use is parsed into a `VectorIcon`, and everything the
 * subset does not cover (gradients, masks, filters, text, ...) makes
 * {@link resolveIcon} return `mode: 'image'` with the reason, so the icon is
 * drawn by `<Image>` from the same SVG instead.
 *
 * The parser is deliberately strict: anything it does not understand is a
 * fallback rather than a guess, so what the Canvas draws always matches what
 * the native SVG renderer would.
 */
import type {
  AspectRatio,
  FillRule,
  IconifyIcon,
  IconInput,
  IconResolveResult,
  LineCap,
  LineJoin,
  Matrix2D,
  VectorDrawCommand,
  VectorIcon,
  VectorShape,
  ViewBox,
} from './types'

const IDENTITY: Matrix2D = [1, 0, 0, 1, 0, 0]
const SVG_NAMESPACE = 'http://www.w3.org/2000/svg'
const XLINK_NAMESPACE = 'http://www.w3.org/1999/xlink'

/** The most icons the resolve cache keeps; the least recently used leave first. */
const CACHE_LIMIT = 512

const cache = new Map<string, IconResolveResult>()

/**
 * An Iconify icon object as a complete SVG document: its box as the
 * `viewBox`, its rotation and flips as a transform group, as `@iconify/utils`'
 * `iconToSVG` builds them, and the XLink namespace declared when the body
 * refers by `xlink:` (as the `noto` and `logos` sets do) without saying where
 * the name is from, which a renderer needs to follow the reference. Missing
 * fields take Iconify's icon defaults (a 16×16 box at 0,0).
 */
export function iconifyToSvg(icon: IconifyIcon): string {
  let left = icon.left ?? 0
  let top = icon.top ?? 0
  let width = icon.width ?? 16
  let height = icon.height ?? 16
  const transforms: string[] = []
  let rotation = icon.rotate ?? 0
  if (icon.hFlip && icon.vFlip) {
    rotation += 2
  }
  else if (icon.hFlip) {
    transforms.push(`translate(${width + left} ${-top})`, 'scale(-1 1)')
    left = top = 0
  }
  else if (icon.vFlip) {
    transforms.push(`translate(${-left} ${height + top})`, 'scale(1 -1)')
    left = top = 0
  }
  rotation = ((rotation % 4) + 4) % 4
  if (rotation === 1) {
    const c = height / 2 + top
    transforms.unshift(`rotate(90 ${c} ${c})`)
  }
  else if (rotation === 2) {
    transforms.unshift(`rotate(180 ${width / 2 + left} ${height / 2 + top})`)
  }
  else if (rotation === 3) {
    const c = width / 2 + left
    transforms.unshift(`rotate(-90 ${c} ${c})`)
  }
  if (rotation % 2 === 1) {
    [width, height] = [height, width]
    ;[left, top] = [top, left]
  }
  const body = transforms.length > 0
    ? `<g transform="${transforms.join(' ')}">${icon.body}</g>`
    : icon.body
  const xlink = /\bxlink:/.test(body)
    ? ` xmlns:xlink="${XLINK_NAMESPACE}"`
    : ''
  return `<svg xmlns="${SVG_NAMESPACE}" viewBox="${left} ${top} ${width} ${height}"${xlink}>${body}</svg>`
}

/**
 * The SVG a `data:image/svg+xml,...` URI holds, percent-encoded or base64
 * (`;base64`), or `null` when it is not such a URI or cannot be decoded.
 */
export function decodeSvgDataUri(uri: string): string | null {
  const comma = uri.indexOf(',')
  if (comma < 0) {
    return null
  }
  const header = uri.slice(0, comma)
  if (!/^data:image\/svg\+xml(?:;[^,]*)?$/i.test(header)) {
    return null
  }
  const payload = uri.slice(comma + 1)
  try {
    if (/;base64$/i.test(header)) {
      const binary = atob(payload.replace(/\s+/g, ''))
      const bytes = new Uint8Array(binary.length)
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i)
      }
      return new TextDecoder().decode(bytes)
    }
    return decodeURIComponent(payload)
  }
  catch {
    return null
  }
}

/**
 * Resolves an icon to what draws it: `mode: 'canvas'` with its `VectorIcon`
 * when the SVG is plain shapes, else `mode: 'image'` with the SVG document and
 * the reason the Canvas cannot draw it. Results are cached by the canonical
 * SVG document.
 */
export function resolveIcon(input: IconInput): IconResolveResult {
  if (typeof input !== 'string' && !isIconifyIcon(input)) {
    return imageResult('', 'invalid icon: expected an Iconify icon object, SVG markup or a data:image/svg+xml URI')
  }
  const svg = canonicalSvg(input)
  const hit = cache.get(svg)
  if (hit) {
    // Most recently used last: the first entry is the one to evict.
    cache.delete(svg)
    cache.set(svg, hit)
    return hit
  }
  let result: IconResolveResult
  if (/^data:/i.test(svg)) {
    // A `data:` URI that is not an SVG document, or that cannot be decoded:
    // shown by `<Image>` as it is.
    result = imageResult(svg, 'not an SVG document: the data URI is not image/svg+xml or could not be decoded')
  }
  else {
    result = parseSvgDocument(svg)
  }
  cache.set(svg, result)
  if (cache.size > CACHE_LIMIT) {
    const oldest = cache.keys().next().value
    if (oldest !== undefined) {
      cache.delete(oldest)
    }
  }
  return result
}

// --- Canonical document ------------------------------------------------------

function isIconifyIcon(input: unknown): input is IconifyIcon {
  return typeof input === 'object' && input !== null
    && typeof (input as { body?: unknown }).body === 'string'
}

/**
 * The SVG document an icon input names, as the cache keys by and the `<Image>`
 * fallback draws: an Iconify icon wrapped in an `<svg>`, a `data:` URI
 * decoded, markup without its prolog and with the namespaces it needs made
 * explicit. A `data:` URI that cannot be decoded is kept as it is.
 */
function canonicalSvg(input: IconInput): string {
  if (typeof input !== 'string') {
    return iconifyToSvg(input)
  }
  const text = input.trim()
  if (/^data:/i.test(text)) {
    // A `data:` URI that cannot be decoded is kept as it is, for `<Image>` to try.
    const decoded = decodeSvgDataUri(text)
    return decoded === null
      ? text
      : canonicalMarkup(decoded)
  }
  return canonicalMarkup(text)
}

/** Markup without its prolog and with the namespaces it needs made explicit. */
function canonicalMarkup(text: string): string {
  const stripped = stripMarkup(text)
  return stripped === null
    ? text.trim()
    : ensureNamespaces(stripped.trim())
}

/**
 * Markup without what does not draw: comments, the XML declaration, other
 * processing instructions, the doctype and CDATA sections. `null` when one of
 * them or a tag is left unclosed.
 */
function stripMarkup(text: string): string | null {
  let out = ''
  let i = 0
  while (i < text.length) {
    const lt = text.indexOf('<', i)
    if (lt < 0) {
      return out + keepText(text.slice(i))
    }
    out += keepText(text.slice(i, lt))
    if (text.startsWith('<!--', lt)) {
      const end = text.indexOf('-->', lt + 4)
      if (end < 0) {
        return null
      }
      i = end + 3
    }
    else if (text.startsWith('<![CDATA[', lt)) {
      const end = text.indexOf(']]>', lt + 9)
      if (end < 0) {
        return null
      }
      i = end + 3
    }
    else if (text.startsWith('<?', lt)) {
      const end = text.indexOf('?>', lt + 2)
      if (end < 0) {
        return null
      }
      i = end + 2
    }
    else if (/^<!doctype/i.test(text.slice(lt, lt + 9))) {
      const end = doctypeEnd(text, lt)
      if (end < 0) {
        return null
      }
      i = end
    }
    else {
      // An element: kept as written.
      const end = tagEnd(text, lt)
      if (end < 0) {
        return null
      }
      out += text.slice(lt, end)
      i = end
    }
  }
  return out
}

/** Text between tags, without the whitespace that only separates them. */
function keepText(text: string): string {
  return /^\s*$/.test(text)
    ? ''
    : text
}

/** Where the doctype starting at `from` ends (after its `>`), `-1` if never. */
function doctypeEnd(text: string, from: number): number {
  let quote = ''
  let subset = false
  for (let i = from + 2; i < text.length; i++) {
    const c = text[i]
    if (quote !== '') {
      if (c === quote) {
        quote = ''
      }
    }
    else if (c === '"' || c === '\'') {
      quote = c
    }
    else if (c === '[') {
      subset = true
    }
    else if (c === ']') {
      subset = false
    }
    else if (c === '>' && !subset) {
      return i + 1
    }
  }
  return -1
}

/** Where the tag starting at `from` (its `<`) ends (after its `>`), `-1` if never. */
export function tagEnd(text: string, from: number): number {
  let quote = ''
  for (let i = from + 1; i < text.length; i++) {
    const c = text[i]
    if (quote !== '') {
      if (c === quote) {
        quote = ''
      }
    }
    else if (c === '"' || c === '\'') {
      quote = c
    }
    else if (c === '>') {
      return i + 1
    }
  }
  return -1
}

/**
 * The namespaces the root `<svg>` needs for renderers that read it as XML:
 * its own when it has none (right after the name, as it is usually written),
 * and XLink's when the markup names by `xlink:` (as `<use xlink:href>`)
 * without saying where the name is from (at the end of the tag).
 */
function ensureNamespaces(markup: string): string {
  if (!/^<svg[\s/>]/.test(markup)) {
    return markup
  }
  const end = tagEnd(markup, 0)
  if (end < 0) {
    return markup
  }
  const root = markup.slice(0, end)
  const withSvgNamespace = /\sxmlns\s*=/.test(root)
    ? markup
    : `<svg xmlns="${SVG_NAMESPACE}"${markup.slice(4)}`
  if (!/\bxlink:/.test(markup) || /\sxmlns:xlink\s*=/.test(root)) {
    return withSvgNamespace
  }
  const rootEnd = end + (withSvgNamespace.length - markup.length)
  const slot = attributeSlot(withSvgNamespace.slice(0, rootEnd))
  return `${withSvgNamespace.slice(0, slot)} xmlns:xlink="${XLINK_NAMESPACE}"${withSvgNamespace.slice(slot)}`
}

/**
 * Where the start tag `root` (through its `>`) takes one more attribute:
 * before its `/` when it closes itself, else before its `>`. What is quoted
 * is skipped, so a value that ends in `/` is not read as the tag's own.
 */
function attributeSlot(root: string): number {
  let quote = ''
  let slot = root.length - 1
  for (let i = 1; i < root.length - 1; i++) {
    const c = root[i]
    if (quote !== '') {
      if (c === quote) {
        quote = ''
      }
    }
    else if (c === '"' || c === '\'') {
      quote = c
    }
    else if (c === '/') {
      slot = i
    }
    else if (!/\s/.test(c)) {
      slot = root.length - 1
    }
  }
  return slot
}

// --- Values ------------------------------------------------------------------

/** Signals that the Canvas cannot draw the document; `reason` says why. */
class Unsupported {
  reason: string

  constructor(reason: string) {
    this.reason = reason
  }
}

function unsupported(reason: string): never {
  throw new Unsupported(reason)
}

const NUMBER = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i

/** A CSS length: a number, `px`, or an absolute CSS unit. */
const LENGTH = /^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)([a-z%]*)$/i
const ABSOLUTE_UNITS: Record<string, number> = {
  px: 1,
  pt: 96 / 72,
  pc: 16,
  in: 96,
  cm: 96 / 2.54,
  mm: 96 / 25.4,
  q: 96 / 101.6,
}

/** A length in user units; percentages and font-relative units are not supported. */
function length(raw: string, name: string): number {
  const value = raw.trim()
  const match = LENGTH.exec(value)
  if (!match) {
    unsupported(`invalid ${name} "${value}"`)
  }
  const unit = (match[2] || 'px').toLowerCase()
  const scale = ABSOLUTE_UNITS[unit]
  if (scale === undefined) {
    unsupported(`unsupported unit "${match[2]}" in ${name}`)
  }
  const n = Number(match[1]) * scale
  if (!Number.isFinite(n)) {
    unsupported(`invalid ${name} "${value}"`)
  }
  return n
}

function number(raw: string, name: string): number {
  const value = raw.trim()
  const n = NUMBER.test(value)
    ? Number(value)
    : Number.NaN
  if (!Number.isFinite(n)) {
    unsupported(`invalid ${name} "${value}"`)
  }
  return n
}

/** `0..1`, as a number or a percentage. */
function opacity(raw: string, name: string): number {
  const value = raw.trim()
  const n = value.endsWith('%')
    ? number(value.slice(0, -1), name) / 100
    : number(value, name)
  return Math.min(1, Math.max(0, n))
}

function keyword<T extends string>(raw: string, allowed: readonly T[], name: string): T | 'inherit' {
  const value = raw.trim().toLowerCase()
  if (value === 'inherit') {
    return 'inherit'
  }
  if ((allowed as readonly string[]).includes(value)) {
    return value as T
  }
  unsupported(`unsupported ${name} "${raw.trim()}"`)
}

// CSS named colors, as NSH's color parser reads them.
const NAMED_COLORS = new Set(
  (
    'aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue darkslategray darkslategrey darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime limegreen linen magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue slateblue slategray slategrey snow springgreen steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen'
  ).split(' '),
)

const HEX_COLOR = /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i
const FUNCTION_COLOR = /^(?:rgb|rgba|hsl|hsla|oklch|oklab)\([\d\s.,%+\-/a-z]*\)$/i

function isColor(value: string): boolean {
  const lower = value.toLowerCase()
  return HEX_COLOR.test(value) || FUNCTION_COLOR.test(value) || lower === 'transparent'
    || NAMED_COLORS.has(lower)
}

/**
 * A paint as the Canvas takes it: `null` for `none`, `"inherit"` to keep the
 * inherited one, else `"currentColor"` or a color.
 */
function paint(raw: string, name: string): string | null {
  const value = raw.trim()
  switch (value.toLowerCase()) {
    case 'none':
      return null
    case 'currentcolor':
      return 'currentColor'
    case 'inherit':
      return 'inherit'
  }
  if (isColor(value)) {
    return value
  }
  unsupported(`unsupported ${name} "${value}"`)
}

// --- Styles ------------------------------------------------------------------

/** The properties an element's shapes are drawn with, after inheritance. */
interface Style {
  /** `null` for `none`, else `"currentColor"` or a color. */
  fill: string | null
  fillRule: FillRule
  fillOpacity: number
  stroke: string | null
  strokeWidth: number
  hasExplicitStrokeWidth: boolean
  linecap: LineCap
  linejoin: LineJoin
  miterlimit: number
  dasharray: number[] | null
  dashoffset: number
  strokeOpacity: number
  /** What the element's `currentColor` resolves to; `null` to let the view's text color show. */
  color: string | null
  visible: boolean
  displayed: boolean
  /** The `opacity` of the element and of every one around it, multiplied. */
  opacity: number
  /** A `paint-order` other than `normal` in effect, inherited; it changes a drawing only where a shape strokes. */
  paintOrder: string | null
}

const INITIAL_STYLE: Style = {
  fill: '#000000',
  fillRule: 'nonzero',
  fillOpacity: 1,
  stroke: null,
  strokeWidth: 1,
  hasExplicitStrokeWidth: false,
  linecap: 'butt',
  linejoin: 'miter',
  miterlimit: 4,
  dasharray: null,
  dashoffset: 0,
  strokeOpacity: 1,
  color: null,
  visible: true,
  displayed: true,
  opacity: 1,
  paintOrder: null,
}

/** The properties that are both presentation attributes and CSS declarations. */
const PRESENTATION_PROPERTIES = new Set([
  'fill',
  'fill-rule',
  'fill-opacity',
  'stroke',
  'stroke-width',
  'stroke-linecap',
  'stroke-linejoin',
  'stroke-miterlimit',
  'stroke-dasharray',
  'stroke-dashoffset',
  'stroke-opacity',
  'opacity',
  'color',
  'display',
  'visibility',
])

const SHARED_ATTRIBUTES = new Set(['id', 'class', 'style', 'transform'])

/** The attributes each supported element has besides the presentation and shared ones. */
const ELEMENT_ATTRIBUTES: Record<string, readonly string[]> = {
  svg: [
    'xmlns',
    'xmlns:xlink',
    'version',
    'x',
    'y',
    'width',
    'height',
    'viewBox',
    'preserveAspectRatio',
    'overflow',
    'zoomAndPan',
    'baseProfile',
    'contentScriptType',
    'contentStyleType',
    'lang',
    'requiredFeatures',
    'requiredExtensions',
    'systemLanguage',
  ],
  g: [],
  path: ['d'],
  rect: [
    'x',
    'y',
    'width',
    'height',
    'rx',
    'ry',
  ],
  circle: ['cx', 'cy', 'r'],
  ellipse: ['cx', 'cy', 'rx', 'ry'],
  line: ['x1', 'y1', 'x2', 'y2'],
  polyline: ['points'],
  polygon: ['points'],
}

/**
 * Attributes that change nothing an icon draws, ignored where they appear:
 * namespaced ones (`inkscape:`, `xml:`), a `xmlns` said once more on an inner
 * element, the `enable-background` hint of design tools, `data-*`, `aria-*`
 * and rendering hints. `clip-rule` only matters with a `clip-path`, which is
 * a fallback.
 */
const IGNORED_ATTRIBUTE = /:|^(?:data-|aria-|xmlns$|enable-background$|role$|tabindex$|focusable$|pointer-events$|cursor$|clip-rule$|(?:shape|color|image|text)-rendering$|color-interpolation(?:-filters)?$)/i

/** Style properties that change nothing an icon draws, ignored where they appear. */
const IGNORED_STYLE_PROPERTY = /^(?:font-|text-|enable-background$|(?:min-|max-)?letter-spacing$|unicode-bidi$|direction$|writing-mode$|(?:dominant|alignment)-baseline$|baseline-shift$|white-space$|pointer-events$|cursor$|(?:shape|color|image|text)-rendering$|color-interpolation(?:-filters)?$|isolation$|overflow$|user-select$|outline(?:-|$)|-(?:webkit|moz|ms|o)-)/i

/** Elements that only describe the icon; nothing in them draws. */
const METADATA_ELEMENTS = new Set(['title', 'desc', 'metadata'])

const SUPPORTED_ELEMENTS = new Set([
  'svg',
  'g',
  'path',
  'rect',
  'circle',
  'ellipse',
  'line',
  'polyline',
  'polygon',
])

interface Element {
  name: string
  attrs: Record<string, string>
  selfClosing: boolean
}

interface Frame {
  name: string
  style: Style
  /** The transform from the root's user space to this element's. */
  transform: Matrix2D
  /** Inside a `display: none` element: nothing in it draws, and nothing in it needs checking. */
  hidden: boolean
}

/**
 * The style an element draws with: its parent's, then its presentation
 * attributes, then its `style` declarations (which win over the attributes, as
 * in CSS). An attribute or property outside the supported subset is a fallback.
 */
function computeStyle(inherited: Style, element: Element): Style {
  const style: Style = { ...inherited }
  const { attrs, name } = element
  const elementAttributes = ELEMENT_ATTRIBUTES[name] ?? []
  for (const attrName in attrs) {
    const value = attrs[attrName]
    if (attrName === 'paint-order') {
      applyPaintOrder(style, value)
    }
    else if (PRESENTATION_PROPERTIES.has(attrName)) {
      applyProperty(style, attrName, value, inherited.opacity)
    }
    else if (!SHARED_ATTRIBUTES.has(attrName) && !elementAttributes.includes(attrName) && !IGNORED_ATTRIBUTE.test(attrName)) {
      unsupported(`unsupported attribute "${attrName}" on <${name}>`)
    }
  }
  const css = attrs.style
  if (css !== undefined) {
    for (const declaration of css.split(';')) {
      const colon = declaration.indexOf(':')
      if (colon < 0) {
        if (declaration.trim() !== '') {
          unsupported(`unsupported style "${declaration.trim()}"`)
        }
        continue
      }
      const property = declaration.slice(0, colon).trim()
      const lower = property.toLowerCase()
      if (lower === 'paint-order') {
        applyPaintOrder(style, declaration.slice(colon + 1))
      }
      else if (PRESENTATION_PROPERTIES.has(lower)) {
        applyProperty(style, lower, declaration.slice(colon + 1), inherited.opacity)
      }
      else if (!IGNORED_STYLE_PROPERTY.test(property)) {
        unsupported(`unsupported style property "${property}"`)
      }
    }
  }
  return style
}

const PAINTS = new Set(['fill', 'stroke', 'markers'])

/**
 * A `paint-order`: `normal` orders nothing, and any other order (the paints,
 * each named once) only matters where a shape strokes, which is looked at
 * there. What is not an order is a fallback.
 */
function applyPaintOrder(style: Style, raw: string): void {
  const value = raw.trim()
  const lower = value.toLowerCase()
  if (lower === 'inherit') {
    return
  }
  const paints = lower.split(/\s+/)
  if (lower !== 'normal' && (paints.length > PAINTS.size || new Set(paints).size !== paints.length || paints.some(paint => !PAINTS.has(paint)))) {
    unsupported(`unsupported paint-order "${value}"`)
  }
  style.paintOrder = lower === 'normal'
    ? null
    : value
}

/** Whether a shape with this style may draw on the Canvas: a `paint-order` that moves the stroke under the fill is beyond it. */
function drawsInPaintOrder(style: Style, name: string): void {
  if (style.paintOrder !== null && style.stroke !== null) {
    unsupported(`unsupported paint-order "${style.paintOrder}" on <${name}>`)
  }
}

function applyProperty(style: Style, name: string, raw: string, inheritedOpacity: number): void {
  switch (name) {
    case 'fill': {
      const value = paint(raw, 'fill')
      if (value !== 'inherit') {
        style.fill = value
      }
      break
    }
    case 'stroke': {
      const value = paint(raw, 'stroke')
      if (value !== 'inherit') {
        style.stroke = value
      }
      break
    }
    case 'color': {
      // `currentColor` on `color` itself, like `inherit`, keeps the inherited color.
      const value = paint(raw, 'color')
      if (value === null) {
        unsupported(`unsupported color "${raw.trim()}"`)
      }
      if (value !== 'inherit' && value !== 'currentColor') {
        style.color = value
      }
      break
    }
    case 'fill-rule': {
      const value = keyword(raw, ['nonzero', 'evenodd'] as const, 'fill-rule')
      if (value !== 'inherit') {
        style.fillRule = value
      }
      break
    }
    case 'fill-opacity':
      style.fillOpacity = opacity(raw, name)
      break
    case 'stroke-width':
      style.strokeWidth = Math.max(0, length(raw, name))
      style.hasExplicitStrokeWidth = true
      break
    case 'stroke-linecap': {
      const value = keyword(raw, ['butt', 'round', 'square'] as const, 'stroke-linecap')
      if (value !== 'inherit') {
        style.linecap = value
      }
      break
    }
    case 'stroke-linejoin': {
      const value = keyword(raw, ['miter', 'round', 'bevel'] as const, 'stroke-linejoin')
      if (value !== 'inherit') {
        style.linejoin = value
      }
      break
    }
    case 'stroke-miterlimit':
      style.miterlimit = Math.max(1, number(raw, name))
      break
    case 'stroke-dasharray': {
      const value = raw.trim().toLowerCase()
      if (value === 'inherit') {
        break
      }
      if (value === 'none') {
        style.dasharray = null
        break
      }
      const dashes = value.split(/[\s,]+/).filter(part => part !== '').map(part => length(part, name))
      if (dashes.some(dash => dash < 0)) {
        unsupported(`unsupported ${name} "${raw.trim()}"`)
      }
      // A list of zeros is a solid line; an odd list repeats itself.
      style.dasharray = dashes.length === 0 || dashes.every(dash => dash === 0)
        ? null
        : dashes.length % 2 === 1
          ? [
              ...dashes,
              ...dashes,
            ]
          : dashes
      break
    }
    case 'stroke-dashoffset':
      style.dashoffset = length(raw, name)
      break
    case 'stroke-opacity':
      style.strokeOpacity = opacity(raw, name)
      break
    case 'opacity':
      style.opacity = inheritedOpacity * opacity(raw, name)
      break
    case 'display': {
      const value = raw.trim().toLowerCase()
      if (value === 'none') {
        style.displayed = false
      }
      else if (value !== 'inherit' && !/^[a-z-]+$/.test(value)) {
        unsupported(`unsupported display "${raw.trim()}"`)
      }
      break
    }
    case 'visibility': {
      const value = keyword(raw, ['visible', 'hidden', 'collapse'] as const, 'visibility')
      if (value !== 'inherit') {
        style.visible = value === 'visible'
      }
      break
    }
  }
}

// --- Transforms --------------------------------------------------------------

function multiply(m: Matrix2D, n: Matrix2D): Matrix2D {
  return [
    m[0] * n[0] + m[2] * n[1],
    m[1] * n[0] + m[3] * n[1],
    m[0] * n[2] + m[2] * n[3],
    m[1] * n[2] + m[3] * n[3],
    m[0] * n[4] + m[2] * n[5] + m[4],
    m[1] * n[4] + m[3] * n[5] + m[5],
  ]
}

function isIdentity(m: Matrix2D): boolean {
  return m[0] === 1 && m[1] === 0 && m[2] === 0 && m[3] === 1 && m[4] === 0 && m[5] === 0
}

const ANGLE_UNITS: Record<string, number> = {
  deg: 1,
  grad: 0.9,
  rad: 180 / Math.PI,
  turn: 360,
}

/** An angle in degrees: a number, or with `deg`, `grad`, `rad` or `turn`. */
function angle(raw: string): number {
  const value = raw.trim()
  const match = /^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)(deg|grad|rad|turn)?$/i.exec(value)
  if (!match) {
    unsupported(`unsupported angle "${value}"`)
  }
  const degrees = Number(match[1]) * ANGLE_UNITS[(match[2] ?? 'deg').toLowerCase()]
  if (!Number.isFinite(degrees)) {
    unsupported(`unsupported angle "${value}"`)
  }
  return degrees
}

/** A `transform` attribute as one matrix. */
function parseTransform(raw: string | undefined): Matrix2D {
  if (raw === undefined) {
    return IDENTITY
  }
  let matrix = IDENTITY
  const list = raw.trim()
  let i = 0
  while (i < list.length) {
    const open = list.indexOf('(', i)
    const close = list.indexOf(')', i)
    if (open < 0 || close < open) {
      unsupported(`invalid transform "${list}"`)
    }
    const name = list.slice(i, open).trim().toLowerCase()
    const args = list.slice(open + 1, close).trim().split(/[\s,]+/).filter(part => part !== '')
    matrix = multiply(matrix, transformFunction(name, args, list))
    i = close + 1
    while (i < list.length && /[\s,]/.test(list[i])) {
      i++
    }
  }
  return matrix
}

function transformFunction(name: string, args: string[], list: string): Matrix2D {
  const count = args.length
  const invalid = (): never => unsupported(`invalid transform "${list}"`)
  const arg = (index: number): number => length(args[index], name)
  switch (name) {
    case 'matrix':
      if (count !== 6) {
        invalid()
      }
      return [
        arg(0),
        arg(1),
        arg(2),
        arg(3),
        arg(4),
        arg(5),
      ]
    case 'translate':
      if (count !== 1 && count !== 2) {
        invalid()
      }
      return [
        1,
        0,
        0,
        1,
        arg(0),
        count === 2
          ? arg(1)
          : 0,
      ]
    case 'scale':
      if (count !== 1 && count !== 2) {
        invalid()
      }
      return [
        arg(0),
        0,
        0,
        count === 2
          ? arg(1)
          : arg(0),
        0,
        0,
      ]
    case 'rotate': {
      if (count !== 1 && count !== 3) {
        invalid()
      }
      const radians = angle(args[0]) * Math.PI / 180
      const cos = Math.cos(radians)
      const sin = Math.sin(radians)
      if (count === 1) {
        return [cos, sin, -sin, cos, 0, 0]
      }
      const cx = arg(1)
      const cy = arg(2)
      return multiply(multiply([1, 0, 0, 1, cx, cy], [cos, sin, -sin, cos, 0, 0]), [1, 0, 0, 1, -cx, -cy])
    }
    case 'skewx':
      if (count !== 1) {
        invalid()
      }
      return [
        1,
        0,
        Math.tan(angle(args[0]) * Math.PI / 180),
        1,
        0,
        0,
      ]
    case 'skewy':
      if (count !== 1) {
        invalid()
      }
      return [
        1,
        Math.tan(angle(args[0]) * Math.PI / 180),
        0,
        1,
        0,
        0,
      ]
    default:
      unsupported(`unsupported transform "${name}" in "${list}"`)
  }
}

// --- Geometry ----------------------------------------------------------------

const PATH_ARGUMENTS: Record<string, number> = {
  m: 2,
  l: 2,
  h: 1,
  v: 1,
  c: 6,
  s: 4,
  q: 4,
  t: 2,
  a: 7,
  z: 0,
}
const PATH_NUMBER = /[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/iy
const PATH_COMMAND = /[MLHVCSQTAZ]/iy
const SEPARATOR = /[\s,]/

/**
 * Checks a path's `d`: every command known, every command with its numbers
 * (an arc's flags as single digits). The Canvas parses the data itself; this
 * only keeps malformed data from drawing differently from the SVG renderer.
 */
function checkPathData(d: string): void {
  let i = 0
  let command = ''
  let arity = 0
  const skipSeparators = (): void => {
    while (i < d.length && SEPARATOR.test(d[i])) {
      i++
    }
  }
  const readNumber = (): void => {
    skipSeparators()
    PATH_NUMBER.lastIndex = i
    const found = PATH_NUMBER.exec(d)
    if (found === null) {
      unsupported('invalid path data')
    }
    // A number too large to be one is infinite, which no SVG renderer draws: an error, as malformed data is.
    if (!Number.isFinite(Number(found[0]))) {
      unsupported('invalid path data')
    }
    i = PATH_NUMBER.lastIndex
  }
  const readFlag = (): void => {
    skipSeparators()
    if (d[i] !== '0' && d[i] !== '1') {
      unsupported('invalid path data')
    }
    i++
  }
  while (true) {
    skipSeparators()
    if (i >= d.length) {
      return
    }
    PATH_COMMAND.lastIndex = i
    const found = PATH_COMMAND.exec(d)
    if (found !== null) {
      command = found[0]
      arity = PATH_ARGUMENTS[command.toLowerCase()]
      i++
    }
    else if (arity === 0) {
      // Nothing follows a close path but a command, and data starts with one.
      unsupported('invalid path data')
    }
    else if (command === 'M') {
      command = 'L'
    }
    else if (command === 'm') {
      command = 'l'
    }
    if (command.toLowerCase() === 'a') {
      readNumber()
      readNumber()
      readNumber()
      readFlag()
      readFlag()
      readNumber()
      readNumber()
    }
    else {
      for (let k = 0; k < arity; k++) {
        readNumber()
      }
    }
  }
}

function attributeNumber(attrs: Record<string, string>, name: string, fallback: number): number {
  const raw = attrs[name]
  return raw === undefined
    ? fallback
    : length(raw, name)
}

/** The shape an element draws, or `null` when it draws nothing (no size, no points). */
function parseShape(name: string, attrs: Record<string, string>): VectorShape | null {
  switch (name) {
    case 'path': {
      const d = attrs.d
      if (d === undefined || d.trim() === '') {
        return null
      }
      checkPathData(d)
      return { kind: 'path', d }
    }
    case 'rect': {
      const width = attributeNumber(attrs, 'width', 0)
      const height = attributeNumber(attrs, 'height', 0)
      if (width <= 0 || height <= 0) {
        return null
      }
      const { rx, ry } = rectRadii(attrs, width, height)
      return {
        kind: 'rect',
        x: attributeNumber(attrs, 'x', 0),
        y: attributeNumber(attrs, 'y', 0),
        width,
        height,
        rx,
        ry,
      }
    }
    case 'circle': {
      const r = attributeNumber(attrs, 'r', 0)
      if (r <= 0) {
        return null
      }
      return {
        kind: 'circle',
        cx: attributeNumber(attrs, 'cx', 0),
        cy: attributeNumber(attrs, 'cy', 0),
        r,
      }
    }
    case 'ellipse': {
      const rx = attributeNumber(attrs, 'rx', 0)
      const ry = attributeNumber(attrs, 'ry', 0)
      if (rx <= 0 || ry <= 0) {
        return null
      }
      return {
        kind: 'ellipse',
        cx: attributeNumber(attrs, 'cx', 0),
        cy: attributeNumber(attrs, 'cy', 0),
        rx,
        ry,
      }
    }
    case 'line':
      return {
        kind: 'line',
        x1: attributeNumber(attrs, 'x1', 0),
        y1: attributeNumber(attrs, 'y1', 0),
        x2: attributeNumber(attrs, 'x2', 0),
        y2: attributeNumber(attrs, 'y2', 0),
      }
    case 'polyline':
    case 'polygon':
      return {
        kind: 'poly',
        points: parsePoints(attrs.points),
        closed: name === 'polygon',
      }
    default:
      unsupported(`unsupported element <${name}>`)
  }
}

/** A `<rect>`'s radii: each defaults to the other, and neither is negative nor over half its side. */
function rectRadii(attrs: Record<string, string>, width: number, height: number): { rx: number, ry: number } {
  const { rx, ry } = attrs
  const rxValue = rx === undefined
    ? (ry === undefined
        ? 0
        : length(ry, 'ry'))
    : length(rx, 'rx')
  const ryValue = ry === undefined
    ? (rx === undefined
        ? 0
        : length(rx, 'rx'))
    : length(ry, 'ry')
  return {
    rx: Math.min(Math.max(0, rxValue), width / 2),
    ry: Math.min(Math.max(0, ryValue), height / 2),
  }
}

function parsePoints(raw: string | undefined): number[] {
  if (raw === undefined || raw.trim() === '') {
    return []
  }
  const parts = raw.trim().split(/[\s,]+/)
  if (parts.length % 2 !== 0) {
    unsupported(`invalid points "${raw.trim()}"`)
  }
  return parts.map(part => length(part, 'points'))
}

// --- Document ----------------------------------------------------------------

function parseSvgDocument(svg: string): IconResolveResult {
  try {
    return {
      mode: 'canvas',
      vector: parseDocument(svg),
      svg,
    }
  }
  catch (error) {
    if (error instanceof Unsupported) {
      return imageResult(svg, error.reason)
    }
    const message = error instanceof Error
      ? error.message
      : String(error)
    return imageResult(svg, `could not parse the SVG (${message})`)
  }
}

function parseDocument(svg: string): VectorIcon {
  const doc = stripMarkup(svg)
  if (doc === null) {
    unsupported('malformed XML: a comment, declaration or tag is left unclosed')
  }
  const commands: VectorDrawCommand[] = []
  const stack: Frame[] = []
  // The root's box is read once the document is parsed, so a malformed document says what is malformed.
  let rootAttrs: Record<string, string> | undefined
  let rootSeen = false
  let i = 0
  while (i < doc.length) {
    const lt = doc.indexOf('<', i)
    if (lt < 0) {
      break
    }
    const end = tagEnd(doc, lt)
    if (end < 0) {
      unsupported('malformed XML: a tag is left unclosed')
    }
    const tag = doc.slice(lt, end)
    i = end
    if (tag.startsWith('</')) {
      const frame = stack.pop()
      const name = tag.slice(2, -1).trim()
      if (frame === undefined) {
        unsupported(`malformed XML: unexpected "</${name}>"`)
      }
      if (frame.name !== name) {
        unsupported(`malformed XML: "</${name}>" closes "<${frame.name}>"`)
      }
      continue
    }
    if (stack.length === 0 && (rootSeen || !/^<svg[\s/>]/.test(tag))) {
      unsupported(rootSeen
        ? `malformed XML: content after the <svg> root (<${readName(tag)}>)`
        : 'no <svg> root element')
    }
    const element = readElement(tag)
    const parent = stack[stack.length - 1]
    if ((parent !== undefined && parent.hidden) || METADATA_ELEMENTS.has(element.name)) {
      if (!element.selfClosing) {
        stack.push({
          name: element.name,
          style: parent?.style ?? INITIAL_STYLE,
          transform: parent?.transform ?? IDENTITY,
          hidden: true,
        })
      }
      continue
    }
    if (!SUPPORTED_ELEMENTS.has(element.name)) {
      unsupported(`unsupported element <${element.name}>`)
    }
    if (parent === undefined) {
      rootSeen = true
    }
    else if (element.name === 'svg') {
      unsupported('nested <svg> elements')
    }
    const style = computeStyle(parent?.style ?? INITIAL_STYLE, element)
    const transform = multiply(parent?.transform ?? IDENTITY, parseTransform(element.attrs.transform))
    const hidden = !style.displayed
    if (!element.selfClosing) {
      stack.push({
        name: element.name,
        style,
        transform,
        hidden,
      })
    }
    if (element.name === 'svg') {
      rootAttrs = element.attrs
    }
    else if (!hidden && style.visible && element.name !== 'g') {
      drawsInPaintOrder(style, element.name)
      const shape = parseShape(element.name, element.attrs)
      if (shape !== null) {
        emitCommand(shape, style, transform, commands)
      }
    }
  }
  if (stack.length > 0) {
    unsupported(`malformed XML: "<${stack[stack.length - 1].name}>" is left unclosed`)
  }
  if (rootAttrs === undefined) {
    unsupported('no <svg> root element')
  }
  const viewBox = rootAttrs.viewBox === undefined
    ? sizeViewBox(rootAttrs)
    : parseViewBox(rootAttrs.viewBox)
  const aspectRatio = parsePreserveAspectRatio(rootAttrs.preserveAspectRatio)
  return { viewBox, aspectRatio, commands }
}

function readName(tag: string): string {
  const match = /^<\/?([\w.:-]+)/.exec(tag)
  return match === null
    ? ''
    : match[1]
}

/** The name and attributes of a start tag. */
function readElement(tag: string): Element {
  const name = readName(tag)
  const selfClosing = /\/\s*>$/.test(tag)
  const attrs: Record<string, string> = {}
  const body = tag.slice(1 + name.length, selfClosing
    ? tag.lastIndexOf('/')
    : tag.length - 1)
  let i = 0
  while (i < body.length) {
    while (i < body.length && /\s/.test(body[i])) {
      i++
    }
    if (i >= body.length) {
      break
    }
    let start = i
    while (i < body.length && !/[\s=]/.test(body[i])) {
      i++
    }
    const attrName = body.slice(start, i)
    while (i < body.length && /\s/.test(body[i])) {
      i++
    }
    let value = ''
    if (body[i] === '=') {
      i++
      while (i < body.length && /\s/.test(body[i])) {
        i++
      }
      const quote = body[i]
      if (quote === '"' || quote === '\'') {
        i++
        start = i
        while (i < body.length && body[i] !== quote) {
          i++
        }
        value = body.slice(start, i)
        i++
      }
      else {
        start = i
        while (i < body.length && !/\s/.test(body[i])) {
          i++
        }
        value = body.slice(start, i)
      }
    }
    if (attrName === '') {
      unsupported(`malformed XML: in "<${name}>"`)
    }
    attrs[attrName] = decodeEntities(value)
  }
  return { name, attrs, selfClosing }
}

const ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: '\'',
}

/** The XML entities an attribute value may hold; others stay as written. */
function decodeEntities(value: string): string {
  if (!value.includes('&')) {
    return value
  }
  return value.replace(
    /&(?:#(\d+)|#[xX]([\dA-Fa-f]+)|([a-z]+));/g,
    (whole: string, decimal: string | undefined, hex: string | undefined, name: string | undefined) => {
      if (decimal !== undefined || hex !== undefined) {
        const code = decimal !== undefined
          ? Number(decimal)
          : Number.parseInt(hex ?? '', 16)
        try {
          return Number.isFinite(code)
            ? String.fromCodePoint(code)
            : ''
        }
        catch {
          return ''
        }
      }
      return name !== undefined && Object.hasOwn(ENTITIES, name)
        ? ENTITIES[name]
        : whole
    },
  )
}

function parseViewBox(raw: string): ViewBox {
  const parts = raw.trim().split(/[\s,]+/)
  if (parts.length !== 4) {
    unsupported(`invalid viewBox "${raw.trim()}"`)
  }
  const values = parts.map((part) => {
    const n = NUMBER.test(part)
      ? Number(part)
      : Number.NaN
    return Number.isFinite(n)
      ? n
      : unsupported(`invalid viewBox "${raw.trim()}"`)
  })
  const [x, y, width, height] = values
  if (!(width > 0) || !(height > 0)) {
    unsupported(`invalid viewBox "${raw.trim()}"`)
  }
  return { x, y, width, height }
}

/** The box of an `<svg>` without a `viewBox`: its `width` and `height` from the origin. */
function sizeViewBox(attrs: Record<string, string>): ViewBox {
  if (attrs.width === undefined || attrs.height === undefined) {
    unsupported('the <svg> has neither a viewBox nor a width and height')
  }
  const width = length(attrs.width ?? '', 'width')
  const height = length(attrs.height ?? '', 'height')
  if (!(width > 0) || !(height > 0)) {
    unsupported(`invalid <svg> size "${attrs.width} × ${attrs.height}"`)
  }
  return { x: 0, y: 0, width, height }
}

const DEFAULT_ASPECT_RATIO: AspectRatio = { alignX: 'mid', alignY: 'mid', meetOrSlice: 'meet' }

function parsePreserveAspectRatio(raw: string | undefined): AspectRatio {
  const value = raw?.trim() ?? ''
  if (value === '') {
    return DEFAULT_ASPECT_RATIO
  }
  const parts = value.toLowerCase().split(/[\s,]+/)
  const defer = parts[0] === 'defer'
  const align = parts[defer ? 1 : 0]
  const meetOrSlice = parts[defer ? 2 : 1]
  if (align === undefined || parts.length > (defer ? 3 : 2)) {
    unsupported(`unsupported preserveAspectRatio "${value}"`)
  }
  if (meetOrSlice !== undefined && meetOrSlice !== 'meet' && meetOrSlice !== 'slice') {
    unsupported(`unsupported preserveAspectRatio "${value}"`)
  }
  if (align === 'none') {
    return { alignX: null, alignY: null, meetOrSlice: 'meet' }
  }
  const match = /^x(min|mid|max)y(min|mid|max)$/.exec(align)
  if (match === null) {
    unsupported(`unsupported preserveAspectRatio "${value}"`)
  }
  return {
    alignX: match[1] as 'min' | 'mid' | 'max',
    alignY: match[2] as 'min' | 'mid' | 'max',
    meetOrSlice: meetOrSlice ?? 'meet',
  }
}

function emitCommand(shape: VectorShape, style: Style, transform: Matrix2D, commands: VectorDrawCommand[]): void {
  const fill = style.fill === 'currentColor'
    ? style.color ?? 'currentColor'
    : style.fill
  const stroke = style.stroke === 'currentColor'
    ? style.color ?? 'currentColor'
    : style.stroke
  if (fill === null && stroke === null) {
    return
  }
  commands.push({
    shape,
    transform: isIdentity(transform)
      ? undefined
      : transform,
    fill,
    fillRule: style.fillRule,
    fillOpacity: style.fillOpacity,
    stroke,
    strokeWidth: style.strokeWidth,
    hasExplicitStrokeWidth: style.hasExplicitStrokeWidth,
    strokeLinecap: style.linecap,
    strokeLinejoin: style.linejoin,
    strokeMiterlimit: style.miterlimit,
    strokeDasharray: style.dasharray,
    strokeDashoffset: style.dashoffset,
    strokeOpacity: style.strokeOpacity,
    opacity: style.opacity,
  })
}

// --- Image fallback ----------------------------------------------------------

const COLOR_ATTRIBUTE = /\s(?:fill|stroke|stop-color|color)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi
const STYLE_ATTRIBUTE = /\sstyle\s*=\s*(?:"([^"]*)"|'([^']*)')/gi
const COLOR_PROPERTY = /(?:^|;)\s*(?:fill|stroke|stop-color|color)\s*:\s*([^;]*)/gi

/** A `<mask>` or `<clipPath>` that holds nothing, closed in its start tag. */
const EMPTY_CUTOUT = /<(?:mask|clipPath)\b[^>]*\/>/g

/** A `<mask>` or `<clipPath>` with what it holds: it cuts the icon where its content is, and does not paint it. */
const CUTOUT = /<(mask|clipPath)\b[^>]*>[\s\S]*?<\/\1\s*>/g

/**
 * Whether an SVG paints with `currentColor` and nothing else, so tinting it
 * with `tintColor: "currentColor"` keeps it right: it holds `currentColor`
 * and no `fill`, `stroke`, `stop-color` or `color` of another color. What a
 * `<mask>` or `<clipPath>` holds is not painted but cut out: its colors only
 * say where. A filter's `flood-color` is not looked at: an icon in the text
 * color with a shadow of its own is still the text color's icon, which only
 * the tint shows (untinted, `currentColor` is black).
 */
function isMonochromeCurrentColor(svg: string): boolean {
  const painted = svg.replace(EMPTY_CUTOUT, '').replace(CUTOUT, '')
  let currentColor = false
  let other = false
  const classify = (paint: string): void => {
    const value = paint.trim().toLowerCase()
    if (value === '' || value === 'none' || value === 'transparent' || value === 'inherit') {
      return
    }
    if (value === 'currentcolor') {
      currentColor = true
    }
    else {
      other = true
    }
  }
  for (const match of painted.matchAll(COLOR_ATTRIBUTE)) {
    classify(match[1] ?? match[2] ?? match[3] ?? '')
  }
  for (const match of painted.matchAll(STYLE_ATTRIBUTE)) {
    for (const declaration of (match[1] ?? match[2] ?? '').matchAll(COLOR_PROPERTY)) {
      classify(declaration[1])
    }
  }
  return currentColor && !other
}

/** A short stable hash (FNV-1a, 32 bit), to key warnings by document. */
function hashString(text: string): string {
  let hash = 0x811C9DC5
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }
  return (hash >>> 0).toString(36)
}

function imageResult(svg: string, reason: string): IconResolveResult {
  return {
    mode: 'image',
    svg,
    reason,
    warningKey: `${reason}#${hashString(svg)}`,
    monochromeCurrentColor: isMonochromeCurrentColor(svg),
  }
}
