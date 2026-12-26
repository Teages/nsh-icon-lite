/**
 * Tricky and gnarly icons, made here to pinch the parser and the renderer
 * where real icon sets rarely do: the compact path syntax sets write in their
 * rare moments (arc flags without spaces, exponents, implicit repeats), boxes
 * off the origin and off the square, transforms nested five deep, every color
 * syntax, the features the Canvas cannot draw (gradients, masks, filters, text)
 * and the malformed input an app may be handed.
 *
 * Each entry says what resolves it (the Canvas draws it, or `<Image>` shows it
 * for a reason) and what its pixels hold, so the suites mount them all and
 * read the picture on a target that draws. The real-world ones are in
 * ./corpus-tricky-real.
 */
import type { IconInput, ViewBox } from 'nsh-icon-lite'
import { DOT, SVG } from '../helpers'

export interface TrickyEntry {
  /** Unique, and the fixture's testID once `tricky-` is prefixed: letters, digits and dashes. */
  id: string
  /** What makes the icon tricky. */
  why: string
  icon: IconInput
  /** What resolves it: the Canvas draws it, or `<Image>` shows it for `reason`. */
  mode: 'canvas' | 'image'
  /** An image's reason for falling back, as `resolveIcon` reports it. */
  reason?: string
  /** An image's `monochromeCurrentColor`: it paints with `currentColor` alone, so it is tinted. */
  monochrome?: boolean
  /**
   * What its pixels hold on a target that draws, on white under `text-red-500`:
   * the text color alone, colors of its own too, or nothing at all. `null` when
   * the platform's own renderer decides (an invalid SVG an `<Image>` may or may
   * not show).
   */
  pixels: 'ink' | 'colors' | 'blank' | null
}

// --- Path data: the syntax icon sets write ------------------------------------

/** A circle of two arcs, their large-arc and sweep flags run into the coordinates (`110 20`, `110-20`). */
export const ARC_COMPACT_LOWER = SVG('<path fill="currentColor" d="M12 2a10 10 0 110 20 10 10 0 110-20z" />')
/** Absolute arcs whose flags run into theirs (`0112 20`), a lens of two bows. */
export const ARC_COMPACT_UPPER = SVG('<path fill="currentColor" d="M4 12A8 8 0 0112 20 8 8 0 014 12z" />')
/** A flag followed by an exponent: `011e1 1e1` is sweep `1`, then x `10`, y `10`. */
export const ARC_FLAG_THEN_EXPONENT = SVG('<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M2 12a1e1 1e1 0 011e1 1e1" />')
/** Scientific notation, upper and lower case. */
export const SCI_NOTATION = SVG('<path fill="currentColor" d="M1e-4 2.5E-3L12 12 24 1e1z" />')
/** Leading decimal points, and two of them in a row: `.5.5` is (0.5, 0.5). */
export const LEADING_DECIMALS = SVG('<path fill="currentColor" d="M.5.5L23.5.5 23.5 23.5.5 23.5z" />')
/** A minus sign that separates numbers: `8-8` is 8, then -8. */
export const MINUS_SEPARATED = SVG('<path fill="currentColor" d="M12 4l8 8-8 8-8-8z" />')
/** One `M`, three points: the rest are implicit `L`s. */
export const IMPLICIT_REPEAT_MOVETO = SVG('<path fill="currentColor" d="M2 22 12 2 22 22z" />')
/** One `l`, three steps. */
export const IMPLICIT_REPEAT_LINETO = SVG('<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M4 6l4 0 0 4 4 0" />')
/** Commas, a tab and a newline as separators, and whitespace before `z`. */
export const COMMAS_WHITESPACE = SVG('<path fill="currentColor" d="M2,2 L12,\t12\n22,2 z" />')
/** Every path command but `Z` on its own, with `H`, `V`, `C`, `S`, `Q`, `T` and `A`. */
export const EVERY_COMMAND = SVG('<path fill="currentColor" stroke="currentColor" stroke-width="1" d="M3 3h4v3l2 2c1 1 2 2 3 3s1 2 2 3q1 1 2 2t2 2a1 1 0 0 1 1 1v1h-1z" />')

export const PATH_SYNTAX = [
  ARC_COMPACT_LOWER,
  ARC_COMPACT_UPPER,
  ARC_FLAG_THEN_EXPONENT,
  SCI_NOTATION,
  LEADING_DECIMALS,
  MINUS_SEPARATED,
  IMPLICIT_REPEAT_MOVETO,
  IMPLICIT_REPEAT_LINETO,
  COMMAS_WHITESPACE,
  EVERY_COMMAND,
]

/** What looks like path data and is not: each falls back with `invalid path data`. */
export const MALFORMED_PATHS = [
  SVG('<path d="M0 0 L1 2 3" />'),
  SVG('<path d="M" />'),
  SVG('<path d="m" />'),
  SVG('<path d="M0 0 1e" />'),
  SVG('<path d="M0 0l1," />'),
  SVG('<path d="M0 0a1 1 0 2 3 4" />'),
  SVG('<path d="M0 0a1 1 0 1" />'),
  SVG('<path d="M0 0 L1e999 0" />'),
  SVG('<path d="M0 0 L-1e999 0 L2 2z" />'),
  SVG('<path d="M0 0c1 2 3" />'),
  SVG('<path d="M0 0 q1 2" />'),
  SVG('<path d="0 0" />'),
]

// --- Geometry -----------------------------------------------------------------

/** Two squares of one winding under `evenodd`: the inner one is a hole. */
export const WINDING = 'M2 2h20v20H2zM8 8h8v8H8z'
export const EVENODD_HOLE = SVG(`<path fill="currentColor" fill-rule="evenodd" d="${WINDING}" />`)
/** The same two squares under `nonzero`: both wind one way, so the inner one fills. */
export const NONZERO_NO_HOLE = SVG(`<path fill="currentColor" d="${WINDING}" />`)
/** A box off the origin, both ways. */
export const NEGATIVE_VIEWBOX = SVG('<circle cx="0" cy="0" r="10" fill="currentColor" />', 'viewBox="-12 -12 24 24"')
export const OFF_ORIGIN_VIEWBOX = SVG('<circle cx="112" cy="52" r="10" fill="currentColor" />', 'viewBox="100 40 24 24"')
/** A wide box in a square icon: letterboxed by `meet`, cropped by `slice`, stretched by `none`. */
const WIDE_RECT = '<rect width="32" height="16" fill="currentColor" />'
export const WIDE_MEET = SVG(WIDE_RECT, 'viewBox="0 0 32 16"')
export const WIDE_SLICE = SVG(WIDE_RECT, 'viewBox="0 0 32 16" preserveAspectRatio="xMinYMin slice"')
export const WIDE_MAX_MEET = SVG(WIDE_RECT, 'viewBox="0 0 32 16" preserveAspectRatio="xMaxYMax meet"')
export const WIDE_NONE = SVG(WIDE_RECT, 'viewBox="0 0 32 16" preserveAspectRatio="none"')
/** 512×384, as a flag or a photo is. */
export const FOUR_THREE_VIEWBOX = SVG('<rect width="512" height="384" fill="currentColor" />', 'viewBox="0 0 512 384"')

// --- Transforms ---------------------------------------------------------------

/** Five groups deep: translate, rotate about a point, a flip, a skew, a matrix, another skew and a translate. */
export const NESTED_TRANSFORMS = SVG(
  '<g transform="translate(10 20)"><g transform="rotate(90 5 5) scale(-1, 1)"><g transform="skewX(45)"><g transform="matrix(1 0 0 1 2 3)"><g transform="skewY(-45) translate(1 1)">'
  + '<rect width="4" height="4" fill="currentColor" />'
  + '</g></g></g></g></g>',
)
/** A bar on the left, moved and mirrored to the right. */
export const FLIPPED_GROUP = SVG('<g transform="translate(24 0) scale(-1 1)"><rect x="4" y="4" width="6" height="16" fill="currentColor" /></g>')
/** Degrees, gradians, radians and turns say the same turn. */
export const TURN_UNITS = SVG(
  '<rect x="10" y="2" width="4" height="8" fill="currentColor" transform="rotate(90 12 12)" />'
  + '<rect x="10" y="2" width="4" height="8" fill="currentColor" transform="rotate(100grad 12 12)" />'
  + '<rect x="10" y="2" width="4" height="8" fill="currentColor" transform="rotate(1.5707963267948966rad 12 12)" />'
  + '<rect x="10" y="2" width="4" height="8" fill="currentColor" transform="rotate(0.25turn 12 12)" />',
)

// --- Paints, opacity ----------------------------------------------------------

/** Half of half of half. */
export const NESTED_OPACITY = SVG('<g opacity="0.5"><g opacity="50%"><g style="opacity: 0.5"><circle cx="12" cy="12" r="10" fill="currentColor" /></g></g></g>')
/** A group that strokes, and a child that fills instead. */
export const PAINT_OVERRIDE = SVG('<g fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20" fill="currentColor" stroke="none" /><path d="M2 12h20" /></g>')
/** A duotone icon: a washed shape under a solid one, as Phosphor draws them. */
export const DUOTONE_OPACITY = SVG('<g fill="currentColor"><path d="M12 2a10 10 0 0 1 10 10a10 10 0 0 1-10 10z" opacity="0.2" /><path d="M12 2a10 10 0 0 1 10 10h-10z" fill-opacity=".9" /></g>')

/** Four color syntaxes in four quadrants: short hex, long hex, long hex with alpha, `rgb()`. */
export const HEX_AND_RGB = SVG(
  '<rect x="1" y="1" width="10" height="10" fill="#f00" />'
  + '<rect x="13" y="1" width="10" height="10" fill="#0000ff" />'
  + '<rect x="1" y="13" width="10" height="10" fill="#ff000080" />'
  + '<rect x="13" y="13" width="10" height="10" fill="rgb(0, 128, 0)" />',
)
/** Four more: `hsl()`, a named color, `rgba()`, `hsl()` with a lead and a decimal. */
export const HSL_AND_NAMED = SVG(
  '<rect x="1" y="1" width="10" height="10" fill="hsl(120, 100%, 25%)" />'
  + '<rect x="13" y="1" width="10" height="10" fill="gold" />'
  + '<rect x="1" y="13" width="10" height="10" fill="rgba(0, 0, 0, 0.5)" />'
  + '<rect x="13" y="13" width="10" height="10" fill="tomato" />',
)
/** The text color and a color of its own: a bell with an amber badge. */
export const BELL_WITH_BADGE = SVG(
  '<path fill="currentColor" d="M12 3a6 6 0 0 0-6 6v4.6L4.2 16.4a1 1 0 0 0 .8 1.6h14a1 1 0 0 0 .8-1.6L18 13.6V9a6 6 0 0 0-6-6z" />'
  + '<path fill="currentColor" d="M9.6 19.5a2.5 2.5 0 0 0 4.8 0z" />'
  + '<circle cx="17.5" cy="6" r="4" fill="#f59e0b" />',
)
/** The `color` the icon names on its root wins over the text around it. */
export const ROOT_COLOR = SVG('<path fill="currentColor" d="M2 2h20v20H2z" />', 'viewBox="0 0 24 24" color="#0000ff"')
/** A `color` of its own partway down, and the text color above it. */
export const GROUP_COLOR = SVG('<g color="#008000"><circle cx="7" cy="12" r="5" fill="currentColor" /></g><circle cx="17" cy="12" r="5" fill="currentColor" />')

// --- Shapes, strokes ----------------------------------------------------------

/** Radii: one for both, `ry` alone, too large for the box, elliptical, negative. */
export const RECT_RADII = SVG(
  '<rect x="1" y="1" width="10" height="6" rx="2" fill="#f00" />'
  + '<rect x="13" y="1" width="10" height="6" ry="3" fill="#00f" />'
  + '<rect x="1" y="9" width="10" height="6" rx="8" fill="#0a0" />'
  + '<rect x="13" y="9" width="10" height="6" rx="3" ry="1" fill="#f00" />'
  + '<rect x="1" y="17" width="10" height="6" rx="-2" fill="#00f" />'
  + '<rect x="13" y="17" width="10" height="6" rx="0" ry="2" fill="#0a0" />',
)
/** `rx` 0 with `ry` 2: square corners, through arcs of no width. */
export const RECT_RX_ZERO = SVG('<rect x="2" y="2" width="20" height="20" rx="0" ry="2" fill="currentColor" />')
/** Radii too large for the box: 8 and 8 clamp to 8 and 6, corners elliptical. */
export const RECT_CLAMPED = SVG('<rect x="2" y="2" width="20" height="12" rx="8" fill="currentColor" />')
export const ELLIPSE = SVG('<ellipse cx="12" cy="12" rx="10" ry="5" fill="currentColor" />')
export const POLYLINE_STROKED = SVG('<polyline points="2,12 8,4 14,16 22,6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" />')
export const POLYGON_FILLED = SVG('<polygon points="12,2 22,22 2,22" fill="currentColor" />')
export const LINE_ROUNDED = SVG('<line x1="3" y1="21" x2="21" y2="3" stroke="currentColor" stroke-width="3" stroke-linecap="round" />')
/** Dashes of 4 with 4 between, started 2 in: the middle of the line is a gap. */
export const DASHED_LINE = SVG('<line x1="0" y1="12" x2="24" y2="12" stroke="currentColor" stroke-width="4" stroke-dasharray="4 4" stroke-dashoffset="2" />')
/** A mitered star whose points are too sharp to keep: beveled past the miter limit. */
export const MITER_LIMIT = SVG('<path fill="none" stroke="currentColor" stroke-width="2" stroke-miterlimit="2" d="M12 2 14 12 22 12 14 14 12 22 10 14 2 12 10 12z" />')
/** A `style` wins over the attributes before it. */
export const STYLE_OVERRIDES = SVG('<rect x="2" y="2" width="20" height="20" fill="#ff0000" style="fill: #0000ff" />')

// --- Documents ----------------------------------------------------------------

/** All that does not draw around what does, in every language. */
export const FULL_DOCUMENT = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">',
  '<!-- made by hand, with a <path d="not parsed" /> inside the comment -->',
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">',
  '  <title>图标 🎨 — icône</title>',
  '  <desc>A dot &amp; a square that does not show</desc>',
  '  <metadata><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"><rdf:Description dc:title="dot" xmlns:dc="http://purl.org/dc/elements/1.1/" /></rdf:RDF></metadata>',
  '  <rect width="24" height="24" fill="#ff0000" display="none" />',
  '  <g visibility="hidden"><circle cx="4" cy="4" r="10" fill="#00ff00" /></g>',
  `  ${DOT}`,
  '  <!-- a comment at the end, and a processing instruction -->',
  '  <?xml-stylesheet type="text/css" href="dot.css"?>',
  '</svg>',
  '',
].join('\n')

/** A document in Chinese, as a UTF-8 base64 `data:` URI. */
export const UTF8_BASE64_URI = `data:image/svg+xml;base64,${btoa(String.fromCharCode(...new TextEncoder().encode(SVG(`<title>图标</title>${DOT}`))))}`

/** Fifty groups, each moving a tenth of a unit. */
export const DEEP_GROUPS = SVG(`${'<g transform="translate(0.1 0.1)">'.repeat(50)}${DOT}${'</g>'.repeat(50)}`)

// --- Iconify flips and turns on a box off the origin --------------------------

/** A 20×10 box at (1, 2). */
export const OFF_SQUARE_BOX = {
  left: 1,
  top: 2,
  width: 20,
  height: 10,
}

// --- Beyond the Canvas --------------------------------------------------------

export const GRADIENT_LOGO = SVG('<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f43f5e" /><stop offset="1" stop-color="#3b82f6" /></linearGradient></defs><circle cx="12" cy="12" r="10" fill="url(#g)" />')
export const CLIP_PATH_MONO = SVG('<defs><clipPath id="c"><circle cx="12" cy="12" r="10" fill="#fff" /></clipPath></defs><rect width="24" height="24" fill="currentColor" clip-path="url(#c)" />')
export const CLIP_PATH_COLORS = SVG('<defs><clipPath id="c"><path d="M12 2 22 22H2z" /></clipPath></defs><g clip-path="url(#c)"><rect width="12" height="24" fill="#22c55e" /><rect x="12" width="12" height="24" fill="#3b82f6" /></g>')
export const MASK_MONO = SVG('<mask id="m"><rect width="24" height="24" fill="#fff" /><circle cx="12" cy="12" r="4" fill="#000" /></mask><circle cx="12" cy="12" r="10" fill="currentColor" mask="url(#m)" />')
export const MASK_ALPHA_MONO = SVG('<mask id="m" style="mask-type: alpha"><path fill="black" d="M2 2h20v20H2z" /></mask><path fill="currentColor" fill-rule="evenodd" d="M2 2h20v20H2zM8 8h8v8H8z" mask="url(#m)" />')
export const MASK_COLORS = SVG('<mask id="m" fill="#fff"><rect width="24" height="24" /></mask><g mask="url(#m)"><rect width="12" height="24" fill="#ef4444" /><rect x="12" width="12" height="24" fill="#3b82f6" /></g>')
export const FILTER_SHADOW = SVG('<filter id="f" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="1" stdDeviation="1" flood-color="#000000" flood-opacity="0.5" /></filter><circle cx="12" cy="12" r="8" fill="currentColor" filter="url(#f)" />')
export const USE_HREF = SVG('<path id="a" fill="currentColor" d="M2 2h20v20H2z" /><use href="#a" x="6" y="6" transform="scale(0.5)" />')
/** A use by `xlink:href`, as Iconify's `noto` and `logos` bodies write it: the root says nothing of the `xlink` name. */
export const USE_XLINK_HREF = SVG('<defs><path id="a" fill="currentColor" d="M2 2h20v20H2z" /></defs><use xlink:href="#a" />')
export const PATTERN = SVG('<pattern id="p" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#000" /><rect x="4" y="4" width="4" height="4" fill="#000" /></pattern><rect width="24" height="24" fill="url(#p)" />')
export const STYLE_RULES = SVG('<style>.a { fill: currentColor } .b { fill: #ffd700 }</style><rect class="a" width="24" height="24" /><circle class="b" cx="12" cy="12" r="6" />')
export const CALENDAR_TEXT = SVG('<rect x="2" y="3" width="20" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="2" /><text x="12" y="17" text-anchor="middle" font-size="9" font-weight="bold" fill="#ef4444">31</text>')
export const IMAGE_HREF = SVG('<image href="data:image/png;base64,iVBORw0KGgo=" x="0" y="0" width="24" height="24" />')
export const FOREIGN_OBJECT = SVG('<foreignObject x="0" y="0" width="24" height="24"><div xmlns="http://www.w3.org/1999/xhtml">hi</div></foreignObject>')
export const SPINNER = SVG('<g><animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="1s" repeatCount="indefinite" /><circle cx="12" cy="4" r="3" fill="currentColor" /></g>')
export const NON_SCALING_STROKE = SVG('<path fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke" d="M2 12h20" />')

// --- Malformed and adversarial ------------------------------------------------

/** Not an SVG document at all, in each way an app may hand one. */
export const NOT_SVG_DATA_URI = 'not an SVG document: the data URI is not image/svg+xml or could not be decoded'
export const INVALID_ICON = 'invalid icon: expected an Iconify icon object, SVG markup or a data:image/svg+xml URI'

// --- The corpora --------------------------------------------------------------

/** The tricky icons the Canvas draws, as `TrickyApp` mounts them. */
export const trickyCanvas: readonly TrickyEntry[] = [
  ...PATH_SYNTAX.map((icon, i): TrickyEntry => ({
    id: `path-syntax-${i + 1}`,
    why: 'compact path syntax',
    icon,
    mode: 'canvas',
    pixels: 'ink',
  })),
  {
    id: 'evenodd-hole',
    why: 'an evenodd hole',
    icon: EVENODD_HOLE,
    mode: 'canvas',
    pixels: 'ink',
  },
  {
    id: 'negative-viewbox',
    why: 'a viewBox off the origin',
    icon: NEGATIVE_VIEWBOX,
    mode: 'canvas',
    pixels: 'ink',
  },
  {
    id: 'off-origin-viewbox',
    why: 'a viewBox at 100, 40',
    icon: OFF_ORIGIN_VIEWBOX,
    mode: 'canvas',
    pixels: 'ink',
  },
  {
    id: 'wide-meet',
    why: 'a 2:1 box, meet',
    icon: WIDE_MEET,
    mode: 'canvas',
    pixels: 'ink',
  },
  {
    id: 'wide-slice',
    why: 'a 2:1 box, slice',
    icon: WIDE_SLICE,
    mode: 'canvas',
    pixels: 'ink',
  },
  {
    id: 'wide-max-meet',
    why: 'a 2:1 box, xMaxYMax meet',
    icon: WIDE_MAX_MEET,
    mode: 'canvas',
    pixels: 'ink',
  },
  {
    id: 'wide-none',
    why: 'a 2:1 box, none',
    icon: WIDE_NONE,
    mode: 'canvas',
    pixels: 'ink',
  },
  {
    id: 'four-three-viewbox',
    why: 'a 512×384 box',
    icon: FOUR_THREE_VIEWBOX,
    mode: 'canvas',
    pixels: 'ink',
  },
  {
    id: 'nested-transforms',
    why: 'five transforms deep',
    icon: NESTED_TRANSFORMS,
    mode: 'canvas',
    pixels: 'ink',
  },
  {
    id: 'flipped-group',
    why: 'a mirrored group',
    icon: FLIPPED_GROUP,
    mode: 'canvas',
    pixels: 'ink',
  },
  {
    id: 'turn-units',
    why: 'deg, grad, rad and turn',
    icon: TURN_UNITS,
    mode: 'canvas',
    pixels: 'ink',
  },
  {
    id: 'nested-opacity',
    why: 'opacity to the eighth',
    icon: NESTED_OPACITY,
    mode: 'canvas',
    pixels: 'ink',
  },
  {
    id: 'paint-override',
    why: 'a stroke and a fill in a group',
    icon: PAINT_OVERRIDE,
    mode: 'canvas',
    pixels: 'ink',
  },
  {
    id: 'duotone-opacity',
    why: 'a washed shape under a solid one',
    icon: DUOTONE_OPACITY,
    mode: 'canvas',
    pixels: 'ink',
  },
  {
    id: 'hex-and-rgb',
    why: 'four hex and rgb colors',
    icon: HEX_AND_RGB,
    mode: 'canvas',
    pixels: 'colors',
  },
  {
    id: 'hsl-and-named',
    why: 'hsl, rgba and named colors',
    icon: HSL_AND_NAMED,
    mode: 'canvas',
    pixels: 'colors',
  },
  {
    id: 'bell-with-badge',
    why: 'the text color and a color of its own',
    icon: BELL_WITH_BADGE,
    mode: 'canvas',
    pixels: 'colors',
  },
  {
    id: 'root-color',
    why: 'a color on the root',
    icon: ROOT_COLOR,
    mode: 'canvas',
    pixels: 'colors',
  },
  {
    id: 'group-color',
    why: 'a color partway down',
    icon: GROUP_COLOR,
    mode: 'canvas',
    pixels: 'colors',
  },
  {
    id: 'rect-radii',
    why: 'every kind of corner radius',
    icon: RECT_RADII,
    mode: 'canvas',
    pixels: 'colors',
  },
  {
    id: 'ellipse',
    why: 'an ellipse',
    icon: ELLIPSE,
    mode: 'canvas',
    pixels: 'ink',
  },
  {
    id: 'polyline-stroked',
    why: 'a stroked polyline',
    icon: POLYLINE_STROKED,
    mode: 'canvas',
    pixels: 'ink',
  },
  {
    id: 'polygon-filled',
    why: 'a filled polygon',
    icon: POLYGON_FILLED,
    mode: 'canvas',
    pixels: 'ink',
  },
  {
    id: 'line-rounded',
    why: 'a rounded line',
    icon: LINE_ROUNDED,
    mode: 'canvas',
    pixels: 'ink',
  },
  {
    id: 'dashed-line',
    why: 'a dash and an offset',
    icon: DASHED_LINE,
    mode: 'canvas',
    pixels: 'ink',
  },
  {
    id: 'miter-limit',
    why: 'a miter limit that bevels',
    icon: MITER_LIMIT,
    mode: 'canvas',
    pixels: 'ink',
  },
  {
    id: 'style-overrides',
    why: 'a style over an attribute',
    icon: STYLE_OVERRIDES,
    mode: 'canvas',
    pixels: 'colors',
  },
  {
    id: 'full-document',
    why: 'a prolog, a doctype, comments, metadata and hidden shapes',
    icon: FULL_DOCUMENT,
    mode: 'canvas',
    pixels: 'ink',
  },
  {
    id: 'utf8-base64-uri',
    why: 'a UTF-8 base64 data URI',
    icon: UTF8_BASE64_URI,
    mode: 'canvas',
    pixels: 'ink',
  },
  {
    id: 'deep-groups',
    why: 'fifty groups deep',
    icon: DEEP_GROUPS,
    mode: 'canvas',
    pixels: 'ink',
  },
]

/** The icons beyond the Canvas, and the input that is no icon: `<Image>` shows what it can. */
export const trickyFallback: readonly TrickyEntry[] = [
  {
    id: 'gradient-logo',
    why: 'a linear gradient',
    icon: GRADIENT_LOGO,
    mode: 'image',
    reason: 'unsupported element <defs>',
    monochrome: false,
    pixels: 'colors',
  },
  {
    id: 'clip-path-mono',
    why: 'a clipPath over the text color',
    icon: CLIP_PATH_MONO,
    mode: 'image',
    reason: 'unsupported element <defs>',
    monochrome: true,
    pixels: 'ink',
  },
  {
    id: 'clip-path-colors',
    why: 'a clipPath over colors',
    icon: CLIP_PATH_COLORS,
    mode: 'image',
    reason: 'unsupported element <defs>',
    monochrome: false,
    pixels: 'colors',
  },
  {
    id: 'mask-mono',
    why: 'a luminance mask over the text color',
    icon: MASK_MONO,
    mode: 'image',
    reason: 'unsupported element <mask>',
    monochrome: true,
    pixels: 'ink',
  },
  {
    id: 'mask-alpha-mono',
    why: 'an alpha mask over the text color',
    icon: MASK_ALPHA_MONO,
    mode: 'image',
    reason: 'unsupported element <mask>',
    monochrome: true,
    pixels: 'ink',
  },
  {
    id: 'mask-colors',
    why: 'a mask over colors',
    icon: MASK_COLORS,
    mode: 'image',
    reason: 'unsupported element <mask>',
    monochrome: false,
    pixels: 'colors',
  },
  {
    id: 'filter-shadow',
    why: 'a drop shadow: still the text color\'s icon, so tinted',
    icon: FILTER_SHADOW,
    mode: 'image',
    reason: 'unsupported element <filter>',
    monochrome: true,
    pixels: 'ink',
  },
  {
    id: 'use-href',
    why: 'a use of a path',
    icon: USE_HREF,
    mode: 'image',
    reason: 'unsupported element <use>',
    monochrome: true,
    pixels: 'ink',
  },
  {
    id: 'use-xlink-href',
    why: 'a use by xlink:href',
    icon: USE_XLINK_HREF,
    mode: 'image',
    reason: 'unsupported element <defs>',
    monochrome: true,
    pixels: 'ink',
  },
  {
    id: 'pattern',
    why: 'a pattern fill',
    icon: PATTERN,
    mode: 'image',
    reason: 'unsupported element <pattern>',
    monochrome: false,
    pixels: 'colors',
  },
  {
    id: 'style-rules',
    why: 'CSS rules in a style element',
    icon: STYLE_RULES,
    mode: 'image',
    reason: 'unsupported element <style>',
    monochrome: false,
    pixels: 'colors',
  },
  {
    id: 'calendar-text',
    why: 'text, a date',
    icon: CALENDAR_TEXT,
    mode: 'image',
    reason: 'unsupported element <text>',
    monochrome: false,
    pixels: 'colors',
  },
  {
    id: 'image-href',
    why: 'an image',
    icon: IMAGE_HREF,
    mode: 'image',
    reason: 'unsupported element <image>',
    monochrome: false,
    pixels: 'blank',
  },
  {
    id: 'foreign-object',
    why: 'a foreignObject',
    icon: FOREIGN_OBJECT,
    mode: 'image',
    reason: 'unsupported element <foreignObject>',
    monochrome: false,
    pixels: 'blank',
  },
  {
    id: 'spinner',
    why: 'an animation',
    icon: SPINNER,
    mode: 'image',
    reason: 'unsupported element <animateTransform>',
    monochrome: true,
    pixels: 'ink',
  },
  {
    id: 'non-scaling-stroke',
    why: 'a stroke that does not scale',
    icon: NON_SCALING_STROKE,
    mode: 'image',
    reason: 'unsupported attribute "vector-effect" on <path>',
    monochrome: true,
    pixels: 'ink',
  },
  {
    id: 'zero-viewbox',
    why: 'a viewBox with no width',
    icon: SVG(DOT, 'viewBox="0 0 0 24"'),
    mode: 'image',
    reason: 'invalid viewBox "0 0 0 24"',
    monochrome: true,
    pixels: null,
  },
  {
    id: 'negative-viewbox-size',
    why: 'a viewBox with a negative height',
    icon: SVG(DOT, 'viewBox="0 0 24 -1"'),
    mode: 'image',
    reason: 'invalid viewBox "0 0 24 -1"',
    monochrome: true,
    pixels: null,
  },
  {
    id: 'empty',
    why: 'an empty string',
    icon: '',
    mode: 'image',
    reason: 'no <svg> root element',
    monochrome: false,
    pixels: 'blank',
  },
  {
    id: 'plain-text',
    why: 'text that is no markup',
    icon: 'not an svg, just words',
    mode: 'image',
    reason: 'no <svg> root element',
    monochrome: false,
    pixels: 'blank',
  },
  {
    id: 'whitespace',
    why: 'whitespace only',
    icon: ' \n\t ',
    mode: 'image',
    reason: 'no <svg> root element',
    monochrome: false,
    pixels: 'blank',
  },
  {
    id: 'unclosed-tag',
    why: 'a tag left unclosed',
    icon: '<svg viewBox="0 0 24 24"><path d="M0 0h1v1z"',
    mode: 'image',
    reason: 'malformed XML: a comment, declaration or tag is left unclosed',
    monochrome: false,
    pixels: 'blank',
  },
  {
    id: 'unclosed-element',
    why: 'an element left unclosed',
    icon: '<svg viewBox="0 0 24 24"><g><path d="M0 0h1v1z" /></svg>',
    mode: 'image',
    reason: 'malformed XML: "</svg>" closes "<g>"',
    monochrome: false,
    pixels: 'blank',
  },
  {
    id: 'mismatched-tag',
    why: 'a tag closed by another',
    icon: '<svg viewBox="0 0 24 24"></path></svg>',
    mode: 'image',
    reason: 'malformed XML: "</path>" closes "<svg>"',
    monochrome: false,
    pixels: 'blank',
  },
  {
    id: 'two-roots',
    why: 'two documents in one',
    icon: SVG(DOT) + SVG(DOT),
    mode: 'image',
    reason: 'malformed XML: content after the <svg> root (<svg>)',
    monochrome: true,
    pixels: null,
  },
  {
    id: 'broken-base64',
    why: 'a base64 payload that is not',
    icon: 'data:image/svg+xml;base64,@@not-base64@@',
    mode: 'image',
    reason: NOT_SVG_DATA_URI,
    monochrome: false,
    pixels: 'blank',
  },
  {
    id: 'broken-percent',
    why: 'a %ZZ that decodes to nothing',
    icon: `data:image/svg+xml,${encodeURIComponent(SVG(DOT)).replace('%3C', '%ZZ')}`,
    mode: 'image',
    reason: NOT_SVG_DATA_URI,
    monochrome: false,
    pixels: 'blank',
  },
  {
    id: 'png-data-uri',
    why: 'a PNG where an SVG was due',
    icon: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=',
    mode: 'image',
    reason: NOT_SVG_DATA_URI,
    monochrome: false,
    pixels: null,
  },
  {
    id: 'null-input',
    why: 'null',
    icon: null as unknown as IconInput,
    mode: 'image',
    reason: INVALID_ICON,
    monochrome: false,
    pixels: 'blank',
  },
  {
    id: 'number-input',
    why: 'a number',
    icon: 42 as unknown as IconInput,
    mode: 'image',
    reason: INVALID_ICON,
    monochrome: false,
    pixels: 'blank',
  },
  {
    id: 'icon-without-body',
    why: 'an object with no body',
    icon: { left: 1 } as unknown as IconInput,
    mode: 'image',
    reason: INVALID_ICON,
    monochrome: false,
    pixels: 'blank',
  },
]

/** The box a 24×24 document resolves to. */
export const BOX_24: ViewBox = { x: 0, y: 0, width: 24, height: 24 }

/** The viewport `TrickyApp` fits in: every icon of the corpora, on screen at once. */
export const TRICKY_VIEWPORT = { x: 0, y: 0, width: 390, height: 640 }
