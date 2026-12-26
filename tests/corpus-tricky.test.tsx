/**
 * Tricky and gnarly icons: the path syntax, the boxes, the transforms, the
 * colors and the features that pinch the parser and the renderer, and the
 * input that is no icon. What the Canvas draws is read command by command,
 * what is beyond it by its reason and whether it is tinted; all of it is
 * mounted (`./fixtures/TrickyApp.tsx`) on every run, and on a target that
 * draws (`nsh test tests --target macos`) read by its pixels too.
 */
import type { IconifyIcon, VectorIcon } from 'nsh-icon-lite'
import type { TrickyEntry } from './fixtures/corpus-tricky'
import type { Picture, RGBA } from './helpers'
import { iconifyToSvg, resolveIcon } from 'nsh-icon-lite'
import { expect, open, test } from 'nsh/test'
import {
  ARC_COMPACT_LOWER,
  BELL_WITH_BADGE,
  BOX_24,
  CLIP_PATH_COLORS,
  CLIP_PATH_MONO,
  DASHED_LINE,
  DUOTONE_OPACITY,
  ELLIPSE,
  EVENODD_HOLE,
  FILTER_SHADOW,
  FLIPPED_GROUP,
  FOUR_THREE_VIEWBOX,
  FULL_DOCUMENT,
  GRADIENT_LOGO,
  GROUP_COLOR,
  HEX_AND_RGB,
  HSL_AND_NAMED,
  LINE_ROUNDED,
  MALFORMED_PATHS,
  MASK_ALPHA_MONO,
  MASK_COLORS,
  MASK_MONO,
  MITER_LIMIT,
  NEGATIVE_VIEWBOX,
  NESTED_OPACITY,
  NESTED_TRANSFORMS,
  NONZERO_NO_HOLE,
  OFF_ORIGIN_VIEWBOX,
  OFF_SQUARE_BOX,
  PATH_SYNTAX,
  POLYGON_FILLED,
  POLYLINE_STROKED,
  RECT_RADII,
  ROOT_COLOR,
  STYLE_OVERRIDES,
  TRICKY_VIEWPORT,
  trickyCanvas,
  trickyFallback,
  TURN_UNITS,
  UTF8_BASE64_URI,
  WIDE_MAX_MEET,
  WIDE_MEET,
  WIDE_NONE,
  WIDE_SLICE,
} from './fixtures/corpus-tricky'
import { trickyRealCanvas, trickyRealFallback } from './fixtures/corpus-tricky-real'
import { colorDistance, commands, DOT, expectColor, expectMatrix, fallback, findType, SVG, vector, whenDrawn, WHITE } from './helpers'

const all: readonly TrickyEntry[] = [
  ...trickyCanvas,
  ...trickyFallback,
  ...trickyRealCanvas,
  ...trickyRealFallback,
]

/** The `d` an SVG's first path is written with. */
function writtenD(svg: string): string {
  const found = / d="([^"]*)"/.exec(svg)
  expect(found).not.toBeNull()
  return found![1]
}

// --- Path data ---------------------------------------------------------------

test('the compact path syntax icon sets write stays on the Canvas, as written', () => {
  for (const icon of PATH_SYNTAX) {
    const shapes = commands(icon).map(command => command.shape)
    expect(shapes).toEqual([
      {
        kind: 'path',
        d: writtenD(icon),
      },
    ])
  }
  // An arc's flags are single characters: `110 20` is large-arc 1, sweep 1, then (10, 20).
  expect(writtenD(ARC_COMPACT_LOWER)).toBe('M12 2a10 10 0 110 20 10 10 0 110-20z')
})

test('what is not path data falls back, numbers too large to be ones too', () => {
  for (const icon of MALFORMED_PATHS) {
    expect(fallback(icon).reason).toBe('invalid path data')
  }
  // Large, but finite.
  expect(commands(SVG('<path d="M0 0L1e308 1e-308 1.7976931348623157e308 0z" />'))).toHaveLength(1)
})

// --- Geometry -----------------------------------------------------------------

test('a hole by evenodd is one, and squares of one winding are solid by nonzero', () => {
  expect(commands(EVENODD_HOLE)[0]).toMatchObject({ fillRule: 'evenodd', fill: 'currentColor' })
  expect(commands(NONZERO_NO_HOLE)[0]).toMatchObject({ fillRule: 'nonzero', fill: 'currentColor' })
})

test('the viewBox sits off the origin, and off the square, as preserveAspectRatio places it', () => {
  expect(vector(NEGATIVE_VIEWBOX).viewBox).toEqual({
    x: -12,
    y: -12,
    width: 24,
    height: 24,
  })
  expect(vector(OFF_ORIGIN_VIEWBOX).viewBox).toEqual({ x: 100, y: 40, width: 24, height: 24 })
  expect(vector(FOUR_THREE_VIEWBOX).viewBox).toEqual({ x: 0, y: 0, width: 512, height: 384 })
  const mid: VectorIcon['aspectRatio'] = { alignX: 'mid', alignY: 'mid', meetOrSlice: 'meet' }
  expect(vector(WIDE_MEET)).toMatchObject({
    viewBox: { x: 0, y: 0, width: 32, height: 16 },
    aspectRatio: mid,
  })
  expect(vector(WIDE_SLICE).aspectRatio).toEqual({ alignX: 'min', alignY: 'min', meetOrSlice: 'slice' })
  expect(vector(WIDE_MAX_MEET).aspectRatio).toEqual({ alignX: 'max', alignY: 'max', meetOrSlice: 'meet' })
  expect(vector(WIDE_NONE).aspectRatio).toEqual({ alignX: null, alignY: null, meetOrSlice: 'meet' })
})

test('shapes take their radii, clamped to their box', () => {
  expect(commands(RECT_RADII).map(command => command.shape)).toEqual([
    {
      kind: 'rect',
      x: 1,
      y: 1,
      width: 10,
      height: 6,
      rx: 2,
      ry: 2,
    },
    {
      kind: 'rect',
      x: 13,
      y: 1,
      width: 10,
      height: 6,
      rx: 3,
      ry: 3,
    },
    {
      kind: 'rect',
      x: 1,
      y: 9,
      width: 10,
      height: 6,
      rx: 5,
      ry: 3,
    },
    {
      kind: 'rect',
      x: 13,
      y: 9,
      width: 10,
      height: 6,
      rx: 3,
      ry: 1,
    },
    {
      kind: 'rect',
      x: 1,
      y: 17,
      width: 10,
      height: 6,
      rx: 0,
      ry: 0,
    },
    {
      kind: 'rect',
      x: 13,
      y: 17,
      width: 10,
      height: 6,
      rx: 0,
      ry: 2,
    },
  ])
  expect(commands(ELLIPSE)[0].shape).toEqual({
    kind: 'ellipse',
    cx: 12,
    cy: 12,
    rx: 10,
    ry: 5,
  })
  expect(commands(POLYLINE_STROKED)[0]).toMatchObject({
    shape: {
      kind: 'poly',
      points: [2, 12, 8, 4, 14, 16, 22, 6],
      closed: false,
    },
    fill: null,
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  })
  expect(commands(POLYGON_FILLED)[0].shape).toEqual({
    kind: 'poly',
    points: [12, 2, 22, 22, 2, 22],
    closed: true,
  })
  expect(commands(LINE_ROUNDED)[0]).toMatchObject({
    shape: {
      kind: 'line',
      x1: 3,
      y1: 21,
      x2: 21,
      y2: 3,
    },
    strokeLinecap: 'round',
    strokeWidth: 3,
  })
  expect(commands(DASHED_LINE)[0]).toMatchObject({
    strokeDasharray: [4, 4],
    strokeDashoffset: 2,
    strokeWidth: 4,
    strokeLinecap: 'butt',
  })
  expect(commands(MITER_LIMIT)[0]).toMatchObject({ strokeMiterlimit: 2, strokeLinejoin: 'miter' })
  expect(commands(STYLE_OVERRIDES)[0].fill).toBe('#0000ff')
})

// --- Transforms, paints -------------------------------------------------------

test('five transforms deep compose into one matrix', () => {
  // translate(10 20) · rotate(90 5 5) · scale(-1 1) · skewX(45) · translate(2 3) · skewY(-45) · translate(1 1)
  expectMatrix(commands(NESTED_TRANSFORMS)[0].transform, [1, 0, -1, -1, 17, 14])
  expectMatrix(commands(FLIPPED_GROUP)[0].transform, [-1, 0, 0, 1, 24, 0])
})

test('degrees, gradians, radians and turns are the same turn', () => {
  const matrices = commands(TURN_UNITS).map(command => command.transform)
  expect(matrices).toHaveLength(4)
  // rotate(90 12 12): (x, y) is at (24 - y, x).
  for (const matrix of matrices) {
    expectMatrix(matrix, [0, 1, -1, 0, 24, 0])
  }
})

test('opacity multiplies down the groups, and paints inherit and override', () => {
  expect(commands(NESTED_OPACITY)[0].opacity).toBeCloseTo(0.125, 12)
  const [fills, strokes] = commands(SVG('<g fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20" fill="currentColor" stroke="none" /><path d="M2 12h20" /></g>'))
  expect(fills).toMatchObject({ fill: 'currentColor', stroke: null })
  expect(strokes).toMatchObject({ fill: null, stroke: 'currentColor', strokeWidth: 2 })
  const [washed, solid] = commands(DUOTONE_OPACITY)
  expect(washed).toMatchObject({ fill: 'currentColor', opacity: 0.2, fillOpacity: 1 })
  expect(solid).toMatchObject({ fill: 'currentColor', opacity: 1, fillOpacity: 0.9 })
})

test('every color syntax passes through as written, and currentColor takes the color named above it', () => {
  expect(commands(HEX_AND_RGB).map(command => command.fill)).toEqual([
    '#f00',
    '#0000ff',
    '#ff000080',
    'rgb(0, 128, 0)',
  ])
  expect(commands(HSL_AND_NAMED).map(command => command.fill)).toEqual([
    'hsl(120, 100%, 25%)',
    'gold',
    'rgba(0, 0, 0, 0.5)',
    'tomato',
  ])
  expect(commands(BELL_WITH_BADGE).map(command => command.fill)).toEqual(['currentColor', 'currentColor', '#f59e0b'])
  expect(commands(ROOT_COLOR)[0].fill).toBe('#0000ff')
  expect(commands(GROUP_COLOR).map(command => command.fill)).toEqual(['#008000', 'currentColor'])
})

// --- Documents ----------------------------------------------------------------

test('a prolog, a doctype, comments, metadata and hidden shapes leave what shows', () => {
  const result = resolveIcon(FULL_DOCUMENT)
  expect(result.mode).toBe('canvas')
  if (result.mode !== 'canvas') {
    return
  }
  expect(result.svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">')).toBe(true)
  expect(result.svg).not.toContain('<?xml')
  expect(result.svg).not.toContain('<!DOCTYPE')
  expect(result.svg).not.toContain('<!--')
  expect(result.svg).toContain('<title>图标 🎨 — icône</title>')
  expect(result.svg).toContain('<desc>A dot &amp; a square that does not show</desc>')
  expect(result.svg).toContain('<metadata>')
  expect(result.vector.viewBox).toEqual(BOX_24)
  expect(result.vector.commands).toHaveLength(1)
  expect(result.vector.commands[0].fill).toBe('currentColor')
})

test('what a design tool adds to an export changes nothing an icon draws', () => {
  // Illustrator and Figma exports: the deprecated `enable-background` hint, as an attribute or a style, `xml:space`, an `id`.
  const exported = `<?xml version="1.0" encoding="utf-8"?>\n<!-- Generator: Adobe Illustrator 24.3.0, SVG Export Plug-In . SVG Version: 6.00 Build 0) -->\n<svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="24px" height="24px" viewBox="0 0 24 24" enable-background="new 0 0 24 24" xml:space="preserve">\n<path fill="currentColor" d="M2 2h20v20H2z"/>\n<g id="Layer_2" style="enable-background:new 0 0 24 24;"><circle cx="12" cy="12" r="6" style="enable-background:new ;" fill="#ff0000"/></g>\n</svg>\n`
  expect(commands(exported).map(command => command.fill)).toEqual(['currentColor', '#ff0000'])
  // A `xmlns` said once more on an inner element, as one icon of the twemoji set has it.
  expect(commands(SVG('<g xmlns="http://www.w3.org/2000/svg"><path xmlns="http://www.w3.org/2000/svg" fill="currentColor" d="M2 2h20v20H2z" /></g>'))).toHaveLength(1)
})

test('a paint-order is inherited, and only matters where a shape strokes', () => {
  // `normal` orders nothing, and an order on a shape that strokes nothing has nothing to order.
  expect(commands(SVG('<path d="M0 0h1v1z" paint-order="normal" stroke="red" fill="blue" /><rect width="2" height="2" paint-order="stroke fill markers" fill="red" style="paint-order: fill markers" />'))).toHaveLength(2)
  expect(commands(SVG('<g paint-order="stroke"><path d="M0 0h1v1z" fill="red" /><rect width="2" height="2" /></g>'))).toHaveLength(2)
  // The stroke under the fill is beyond the Canvas, wherever the order was written: the first stroked shape says so.
  expect(fallback(SVG('<g paint-order="stroke"><path d="M0 0h1v1z" fill="red" /><path d="M0 0h1v1z" stroke="blue" /></g>')).reason).toBe('unsupported paint-order "stroke" on <path>')
  expect(fallback(SVG('<path d="M0 0h1v1z" stroke="blue" paint-order="stroke fill markers" />')).reason).toBe('unsupported paint-order "stroke fill markers" on <path>')
  expect(fallback(SVG('<path d="M0 0h1v1z" stroke="blue" style="paint-order: stroke" />')).reason).toBe('unsupported paint-order "stroke" on <path>')
  expect(fallback(SVG('<rect width="1" height="1" stroke="blue" paint-order="stroke" />')).reason).toBe('unsupported paint-order "stroke" on <rect>')
  // A stroke of none is no stroke; a child may put the order back to normal.
  expect(commands(SVG('<g paint-order="stroke"><path d="M0 0h1v1z" stroke="none" fill="red" /><path d="M2 0h1v1z" stroke="blue" paint-order="normal" /></g>'))).toHaveLength(2)
  // What is not an order is a fallback.
  expect(fallback(SVG('<path d="M0 0h1v1z" paint-order="garbage" />')).reason).toBe('unsupported paint-order "garbage"')
  expect(fallback(SVG('<path d="M0 0h1v1z" paint-order="stroke stroke" />')).reason).toBe('unsupported paint-order "stroke stroke"')
})

test('a UTF-8 base64 data URI draws as its markup', () => {
  expect(commands(UTF8_BASE64_URI)).toEqual(commands(SVG(`<title>图标</title>${DOT}`)))
})

// --- Iconify flips and turns ---------------------------------------------------

test('Iconify flips and turns on a box off the origin', () => {
  const svg = (extra: Partial<IconifyIcon>): string => iconifyToSvg({
    body: DOT,
    ...OFF_SQUARE_BOX,
    ...extra,
  })
  const head = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 20"><g transform="'
  expect(svg({ hFlip: true, rotate: 1 })).toBe(`${head}rotate(90 5 5) translate(21 -2) scale(-1 1)">${DOT}</g></svg>`)
  expect(svg({ vFlip: true, rotate: 3 })).toBe(`${head}rotate(-90 10 10) translate(-1 12) scale(1 -1)">${DOT}</g></svg>`)
  expect(svg({ rotate: 2 })).toBe(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="1 2 20 10"><g transform="rotate(180 11 7)">${DOT}</g></svg>`)
  const turned = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="2 1 10 20"><g transform="`
  // Both flips are a half turn, before the quarter asked for.
  expect(svg({ hFlip: true, vFlip: true, rotate: 1 })).toBe(`${turned}rotate(-90 11 11)">${DOT}</g></svg>`)
  expect(svg({ hFlip: true, vFlip: true, rotate: 3 })).toBe(`${turned}rotate(90 7 7)">${DOT}</g></svg>`)

  const matrix = (extra: Partial<IconifyIcon>): readonly number[] | undefined => vector(svg(extra)).commands[0].transform
  // A flipped box turned a quarter is the same map whichever way it was flipped.
  expectMatrix(matrix({ hFlip: true, rotate: 1 }), [0, -1, -1, 0, 12, 21])
  expectMatrix(matrix({ vFlip: true, rotate: 3 }), [0, -1, -1, 0, 12, 21])
  expectMatrix(matrix({ rotate: 2 }), [-1, 0, 0, -1, 22, 14])
  expectMatrix(matrix({ hFlip: true, vFlip: true, rotate: 1 }), [0, -1, 1, 0, 0, 22])
  expectMatrix(matrix({ hFlip: true, vFlip: true, rotate: 3 }), [0, 1, -1, 0, 14, 0])
  expect(vector(svg({ hFlip: true, rotate: 1 })).viewBox).toEqual({ x: 0, y: 0, width: 10, height: 20 })
  expect(vector(svg({ rotate: 2 })).viewBox).toEqual({ x: 1, y: 2, width: 20, height: 10 })
  expect(vector(svg({ hFlip: true, vFlip: true, rotate: 3 })).viewBox).toEqual({ x: 2, y: 1, width: 10, height: 20 })
})

// --- Beyond the Canvas --------------------------------------------------------

test('a mask or a clip path cuts an icon, it does not paint it: the text color alone still tints', () => {
  // The mask's own white and black, and the clip path's, said where to cut; they are not the icon's colors.
  expect(fallback(MASK_MONO)).toMatchObject({ mode: 'image', reason: 'unsupported element <mask>', monochromeCurrentColor: true })
  expect(fallback(MASK_ALPHA_MONO).monochromeCurrentColor).toBe(true)
  expect(fallback(CLIP_PATH_MONO)).toMatchObject({ reason: 'unsupported element <defs>', monochromeCurrentColor: true })
  expect(fallback(SVG(`<mask id="m" fill="#fff" stroke="#000"><rect width="24" height="24" /></mask>${DOT}`)).monochromeCurrentColor).toBe(true)
  // A mask closed in its start tag, then another: each is cut out alone, and what is painted still counts.
  const cutouts = SVG('<defs><clipPath id="a"/><clipPath id="b"><rect fill="#fff" width="24" height="24" /></clipPath></defs><rect fill="#fff" width="1" height="1" /><path fill="currentColor" d="M0 0h1v1z" clip-path="url(#b)" />')
  expect(fallback(cutouts).monochromeCurrentColor).toBe(false)
  // Colors of the icon's own still make it more than the text color: under a mask, or beside it.
  expect(fallback(MASK_COLORS).monochromeCurrentColor).toBe(false)
  expect(fallback(CLIP_PATH_COLORS).monochromeCurrentColor).toBe(false)
  expect(fallback(GRADIENT_LOGO)).toMatchObject({ reason: 'unsupported element <defs>', monochromeCurrentColor: false })
  // A filter's own color is not the icon's paint: untinted, `currentColor` is black, and the icon would not be the text color's.
  expect(fallback(FILTER_SHADOW)).toMatchObject({ reason: 'unsupported element <filter>', monochromeCurrentColor: true })
})

test('a document that names by xlink: says where the name is from, for the renderer', () => {
  // Regression: Iconify's `noto` and `logos` bodies hold `<use xlink:href>`, and a root with only `xmlns` made
  // the native renderer reject the document (`unknown namespace prefix 'xlink'`): the icon showed nothing.
  const declared = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" xmlns:xlink="http://www.w3.org/1999/xlink">'
  const byXlink = SVG('<defs><path id="a" fill="currentColor" d="M2 2h20v20H2z" /></defs><use xlink:href="#a" />')
  expect(fallback(byXlink).svg).toBe(`${declared}<defs><path id="a" fill="currentColor" d="M2 2h20v20H2z" /></defs><use xlink:href="#a" /></svg>`)
  expect(fallback(byXlink).monochromeCurrentColor).toBe(true)
  // Without the SVG namespace either.
  expect(fallback('<svg viewBox="0 0 24 24"><use xlink:href="#a" /></svg>').svg.startsWith(declared)).toBe(true)
  // An Iconify icon's document declares it too; one that does not name by xlink is as it was.
  const body = '<use xlink:href="#a" /><path fill="currentColor" d="M2 2h20v20H2z" />'
  expect(resolveIcon({ body, width: 24, height: 24 })).toMatchObject({
    mode: 'image',
    reason: 'unsupported element <use>',
    svg: `${declared}<use xlink:href="#a" /><path fill="currentColor" d="M2 2h20v20H2z" /></svg>`,
  })
  expect(resolveIcon({ body: DOT, width: 24, height: 24 })).toMatchObject({
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20z" /></svg>',
  })
  // A declaration of its own stays, in either quote.
  expect(fallback(SVG('<use xlink:href="#a" />', 'xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 24 24"')).svg)
    .toBe(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 24 24"><use xlink:href="#a" /></svg>`)
  // A value that ends in a slash is not the tag closing itself.
  expect(fallback('<svg xmlns="http://www.w3.org/2000/svg" data-x="a/"><use xlink:href="#a" /></svg>').svg)
    .toBe(`<svg xmlns="http://www.w3.org/2000/svg" data-x="a/" xmlns:xlink="http://www.w3.org/1999/xlink"><use xlink:href="#a" /></svg>`)
  expect(fallback(`<svg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' viewBox="0 0 24 24"><use xlink:href="#a"/></svg>`).svg)
    .toBe(`<svg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' viewBox="0 0 24 24"><use xlink:href="#a"/></svg>`)
})

test('every entry resolves as it says', () => {
  const problems: string[] = []
  for (const entry of all) {
    const result = resolveIcon(entry.icon)
    if (result.mode !== entry.mode) {
      problems.push(`${entry.id}: ${result.mode}, not ${entry.mode}`)
      continue
    }
    if (result.mode === 'image') {
      if (result.reason !== entry.reason) {
        problems.push(`${entry.id}: "${result.reason}", not "${entry.reason}"`)
      }
      if (result.monochromeCurrentColor !== entry.monochrome) {
        problems.push(`${entry.id}: monochromeCurrentColor ${result.monochromeCurrentColor}, not ${entry.monochrome}`)
      }
    }
    else if (result.vector.commands.length === 0) {
      problems.push(`${entry.id}: the Canvas draws nothing`)
    }
  }
  expect(problems).toEqual([])
})

test('the corpora have unique ids, and say what they are', () => {
  const ids = all.map(entry => entry.id)
  expect(new Set(ids).size).toBe(ids.length)
  for (const entry of all) {
    expect(entry.id).toMatch(/^[a-z0-9-]+$/)
    expect(entry.why.length).toBeGreaterThan(0)
    if (entry.mode === 'image') {
      expect(entry.reason).toBeDefined()
      expect(entry.monochrome).toBeDefined()
    }
  }
})

// --- Mounted ------------------------------------------------------------------

test('every tricky icon mounts, on the Canvas or as an Image, in its box', async () => {
  const app = await open('./fixtures/TrickyApp.tsx', TRICKY_VIEWPORT)
  const tree = app.layoutTree()
  const problems: string[] = []
  for (const entry of all) {
    const type = findType(tree, `tricky-${entry.id}`)
    if (type !== entry.mode) {
      problems.push(`${entry.id}: a ${type}, not a ${entry.mode}`)
    }
    const layout = app.layout(`id:tricky-${entry.id}`)
    if (layout === null || layout.width !== 32 || layout.height !== 32) {
      problems.push(`${entry.id}: laid out as ${JSON.stringify(layout)}`)
    }
  }
  expect(problems).toEqual([])
})

test('on a target that draws, every tricky icon shows what it says', async () => {
  const app = await open('./fixtures/TrickyApp.tsx', TRICKY_VIEWPORT)
  // The images finish loading.
  await app.wait(150)
  // A headless run draws nothing: the pixels are read by `nsh test tests --target macos`.
  const problem = await whenDrawn(app, TRICKY_VIEWPORT, (shot) => {
    const bg = shot.colorOf(app.layout('id:swatch-bg')!)
    const ink = shot.colorOf(app.layout('id:swatch-ink')!)
    if (bg === null || ink === null) {
      return 'the swatches are off screen'
    }
    if (colorDistance(bg, WHITE) > 2) {
      return `the background is ${bg.join(', ')}`
    }
    if (colorDistance(ink, WHITE) <= 100) {
      return `the text color's swatch shows ${ink.join(', ')}: not drawn yet`
    }
    const problems: string[] = []
    for (const entry of all) {
      if (entry.pixels === null) {
        continue
      }
      const box = app.layout(`id:tricky-${entry.id}`)!
      const { painted, other } = shot.ink(box, bg, ink)
      const shown = entry.pixels === 'ink'
        ? painted > 0 && other === 0
        : entry.pixels === 'colors'
          ? painted > 0 && other > 0
          : painted === 0
      if (!shown) {
        problems.push(`${entry.id}: ${entry.pixels}, but painted ${painted} and other ${other}`)
      }
    }
    return problems.length === 0
      ? null
      : problems.join('; ')
  })
  expect(problem).toBeNull()
}, 60000)

// --- The pixels, point by point ------------------------------------------------

/** The 48pt icons of `TrickyPixelsApp`, two pixels to a unit of a 24×24 box, all on screen. */
const PIXELS_VIEWPORT = { x: 0, y: 0, width: 390, height: 480 }

/** What is still off in the picture of `TrickyPixelsApp`, point by point; `null` when every point is as the math says. */
function readPoints(app: Awaited<ReturnType<typeof open>>, shot: Picture): string | null {
  /** The pixel at `dx`, `dy` points into the icon `id`. */
  const at = (id: string, dx: number, dy: number): RGBA | null => {
    const box = app.layout(`id:px-${id}`)!
    return shot.at(box.x + dx, box.y + dy)
  }
  const swatch = (id: string): RGBA => shot.colorOf(app.layout(`id:swatch-${id}`)!)!
  const bg = swatch('bg')
  const ink = swatch('ink')
  if (colorDistance(bg, WHITE) > 2 || colorDistance(ink, WHITE) <= 100) {
    return `the swatches show ${bg.join(', ')} and ${ink.join(', ')}: not drawn yet`
  }
  const problems: string[] = []
  const check = (what: string, assertion: () => void): void => {
    try {
      assertion()
    }
    catch (error) {
      problems.push(`${what}: ${error instanceof Error
        ? error.message
        : String(error)}`)
    }
  }
  const total = (a: RGBA, b: RGBA): number => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2])

  // The Canvas tells the color syntaxes apart, as the swatches read them.
  for (const [a, b] of [
    ['red', 'blue'],
    ['gold', 'tomato'],
    ['ink', 'blue-ink'],
    ['dark-green', 'half-black'],
  ]) {
    check(`swatches ${a} and ${b} differ`, () => expect(total(swatch(a), swatch(b))).toBeGreaterThan(40))
  }

  // A hole by evenodd, solid by nonzero.
  check('the evenodd hole is the background', () => expectColor(at('evenodd', 24, 24), bg, 2))
  check('the evenodd ring is ink', () => expectColor(at('evenodd', 24, 10), ink))
  check('nonzero fills the middle', () => expectColor(at('nonzero', 24, 24), ink))
  // A 2:1 box in a square: letterboxed by meet, to an edge by xMaxYMax, filled by slice, stretched by none.
  check('meet: the top is bare', () => expectColor(at('wide-meet', 24, 4), bg, 2))
  check('meet: the middle is ink', () => expectColor(at('wide-meet', 24, 24), ink))
  check('meet: the bottom is bare', () => expectColor(at('wide-meet', 24, 44), bg, 2))
  check('slice: the corner is ink', () => expectColor(at('wide-slice', 4, 4), ink))
  check('slice: the middle is ink', () => expectColor(at('wide-slice', 24, 24), ink))
  check('slice: the far corner is ink', () => expectColor(at('wide-slice', 44, 44), ink))
  check('xMaxYMax meet: the top is bare', () => expectColor(at('wide-max-meet', 24, 4), bg, 2))
  check('xMaxYMax meet: the bottom is ink', () => expectColor(at('wide-max-meet', 24, 44), ink))
  check('none: the top is ink', () => expectColor(at('wide-none', 24, 4), ink))
  check('none: the far corner is ink', () => expectColor(at('wide-none', 44, 44), ink))
  // Dashes of 4 with 4 between, started 2 in: a gap at 8, a dash at 16, a gap at 24, a dash at 32, a gap at 40.
  check('dash: a gap at 8', () => expectColor(at('dash', 8, 24), bg, 2))
  check('dash: a dash at 16', () => expectColor(at('dash', 16, 24), ink))
  check('dash: a gap at 24', () => expectColor(at('dash', 24, 24), bg, 2))
  check('dash: a dash at 32', () => expectColor(at('dash', 32, 24), ink))
  check('dash: a gap at 40', () => expectColor(at('dash', 40, 24), bg, 2))
  // A style over an attribute.
  check('a style wins', () => expectColor(at('style', 24, 24), swatch('blue')))
  // Color syntaxes, each as its swatch.
  check('short hex', () => expectColor(at('colors', 12, 12), swatch('red')))
  check('long hex', () => expectColor(at('colors', 36, 12), swatch('blue')))
  check('hex with alpha', () => expectColor(at('colors', 12, 36), swatch('translucent-red')))
  check('rgb()', () => expectColor(at('colors', 36, 36), swatch('green')))
  check('hsl()', () => expectColor(at('named', 12, 12), swatch('dark-green')))
  check('a named color', () => expectColor(at('named', 36, 12), swatch('gold')))
  check('rgba()', () => expectColor(at('named', 12, 36), swatch('half-black')))
  check('another named color', () => expectColor(at('named', 36, 36), swatch('tomato')))
  // currentColor is the color named above it, or the text around it.
  check('a color on the root', () => expectColor(at('root-color', 24, 24), swatch('blue')))
  check('a color partway down', () => expectColor(at('group-color', 14, 24), swatch('group-green')))
  check('the text color beside it', () => expectColor(at('group-color', 34, 24), ink))
  // A bell in the text color with a badge of its own.
  check('the bell is the text color', () => expectColor(at('bell', 24, 28), swatch('blue-ink')))
  check('the badge is its own color', () => expectColor(at('bell', 35, 12), swatch('badge')))
  // A mirrored group.
  check('a mirrored bar is on the right', () => expectColor(at('flip', 34, 24), ink))
  check('and not on the left', () => expectColor(at('flip', 8, 24), bg, 2))
  // Five transforms deep: the 4×4 square is a diamond about (17, 12).
  check('the diamond is ink', () => expectColor(at('nested', 34, 24), ink))
  check('below the diamond is bare', () => expectColor(at('nested', 34, 31), bg, 2))
  check('far from the diamond is bare', () => expectColor(at('nested', 8, 8), bg, 2))
  // Regression: the box was cut in viewport space, so a viewBox off the origin lost its icon, or kept a quarter of it.
  check('a viewBox at -12, -12 draws its whole circle', () => expectColor(at('negative-box', 24, 12), ink))
  check('to the middle', () => expectColor(at('negative-box', 24, 24), ink))
  check('and no square around it', () => expectColor(at('negative-box', 4, 4), bg, 2))
  check('a viewBox at 100, 40 draws its circle', () => expectColor(at('off-origin-box', 24, 12), ink))
  check('to the middle', () => expectColor(at('off-origin-box', 24, 24), ink))
  check('and no square around it', () => expectColor(at('off-origin-box', 4, 4), bg, 2))
  // A rect with rx 0 and ry 2 has square corners, through arcs of no width.
  check('a rect with rx 0 keeps its corner', () => expectColor(at('rect-rx-zero', 6, 6), ink))
  check('and its middle', () => expectColor(at('rect-rx-zero', 24, 24), ink))
  // Radii too large for the box are clamped to half its sides: the corners of a 20×12 rect are elliptical, 8 by 6.
  check('a clamped corner is bare', () => expectColor(at('rect-clamped', 6, 6), bg, 2))
  check('its top edge is ink', () => expectColor(at('rect-clamped', 24, 8), ink))
  check('and its middle', () => expectColor(at('rect-clamped', 24, 16), ink))
  // A turn in degrees, gradians, radians and turns: the bar above the center is now right of it.
  check('the bar turned to the right', () => expectColor(at('turn-units', 36, 24), ink))
  check('and left the top', () => expectColor(at('turn-units', 24, 12), bg, 2))
  // The document draws its dot, and none of what is hidden.
  check('the document draws its dot', () => expectColor(at('document', 24, 24), ink))
  check('and no hidden square', () => expectColor(at('document', 24, 2), bg, 2))
  // Opacity to the eighth is an eighth of the ink over the background.
  check('opacity to the eighth', () => {
    const faded = at('opacity', 24, 24)
    expectColor(faded, [
      bg[0] + 0.125 * (ink[0] - bg[0]),
      bg[1] + 0.125 * (ink[1] - bg[1]),
      bg[2] + 0.125 * (ink[2] - bg[2]),
      255,
    ], 20)
  })
  // The duotone: washed only below, washed and solid above.
  check('the duotone is washed below', () => {
    const washed = at('duotone', 34, 34)
    expectColor(washed, [
      bg[0] + 0.2 * (ink[0] - bg[0]),
      bg[1] + 0.2 * (ink[1] - bg[1]),
      bg[2] + 0.2 * (ink[2] - bg[2]),
      255,
    ], 24)
  })
  check('and solid above', () => expectColor(at('duotone', 34, 14), ink, 24))
  check('the two differ', () => expect((at('duotone', 34, 34)![1] - at('duotone', 34, 14)![1])).toBeGreaterThan(80))

  // Beyond the Canvas, by <Image>: a mask and a clip path tinted with the text color.
  check('a masked ring is tinted', () => expectColor(at('mask-mono', 34, 24), ink, 24))
  check('and its hole is bare', () => expectColor(at('mask-mono', 24, 24), bg, 4))
  check('a clip path is tinted', () => expectColor(at('clip-mono', 24, 24), ink, 24))
  check('and cuts the corner', () => expectColor(at('clip-mono', 2, 2), bg, 2))
  // A gradient is of its own colors.
  check('a gradient is neither background nor ink', () => {
    const middle = at('gradient', 24, 24)!
    expect(total(middle, bg)).toBeGreaterThan(40)
    expect(total(middle, ink)).toBeGreaterThan(40)
  })
  // Colors under a mask are their own.
  check('colors under a mask: red', () => expectColor(at('mask-colors', 12, 24), swatch('mask-red'), 24))
  check('colors under a mask: blue', () => expectColor(at('mask-colors', 36, 24), swatch('blue-500'), 24))
  return problems.length === 0
    ? null
    : problems.join('; ')
}

test('on a target that draws, the pixels land where the math says', async () => {
  const app = await open('./fixtures/TrickyPixelsApp.tsx', PIXELS_VIEWPORT)
  await app.wait(150)
  // A headless run draws nothing: the points are read by `nsh test tests --target macos`.
  const problem = await whenDrawn(app, PIXELS_VIEWPORT, shot => readPoints(app, shot))
  expect(problem).toBeNull()
}, 60000)
