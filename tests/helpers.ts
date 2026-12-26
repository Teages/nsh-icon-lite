/**
 * What the suites share: the documents the parser suites resolve, the layout
 * tree lookups of the app suites, what `console.warn` says, and the picture a
 * graphical target takes of an app (`nsh test --target macos`), read by its
 * pixels. A headless run draws nothing: there `picture` is `null`, and a
 * suite's pixel checks wait for a target that draws.
 *
 * The fixtures import this too for `SVG` and the documents, so it takes no
 * `nsh/test`: what fails throws.
 */
import type { IconInput, IconResolveResult, VectorIcon } from 'nsh-icon-lite'
import type { App, LayoutTreeNode, ViewLayout } from 'nsh/test'
// eslint-disable-next-line unicorn/prefer-node-protocol -- NSH declares its standard modules without the `node:` prefix
import { inflateSync } from 'zlib'
import { resolveIcon } from 'nsh-icon-lite'

export type Fallback = Extract<IconResolveResult, { mode: 'image' }>

/** An SVG document, in a 24×24 box unless `attrs` says otherwise. */
export const SVG = (body: string, attrs = 'viewBox="0 0 24 24"'): string => `<svg xmlns="http://www.w3.org/2000/svg" ${attrs}>${body}</svg>`

/** A dot in the text color. */
export const DOT = '<path fill="currentColor" d="M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20z" />'

/** What the Canvas draws an SVG as; fails the test when it falls back. */
export function vector(input: IconInput): VectorIcon {
  const result = resolveIcon(input)
  if (result.mode !== 'canvas') {
    throw new Error(`expected the Canvas to draw this icon, but it fell back: ${result.reason}`)
  }
  return result.vector
}

/** What makes an icon fall back to `<Image>`; fails the test when the Canvas draws it. */
export function fallback(input: IconInput): Fallback {
  const result = resolveIcon(input)
  if (result.mode !== 'image') {
    throw new Error('expected this icon to fall back to <Image>, but the Canvas draws it')
  }
  return result
}

/** The commands of an SVG the Canvas draws, without their transforms (identity transforms are `undefined`). */
export function commands(input: IconInput): VectorIcon['commands'] {
  return vector(input).commands
}

/** Fails when `actual` is not `expected`, each entry within 5e-10; a matrix that is not there fails as one of no entries. */
export function expectMatrix(actual: readonly number[] | undefined, expected: readonly number[]): void {
  if (actual === undefined || actual.length !== expected.length) {
    throw new Error(`expected a matrix of ${expected.length} entries, got ${actual === undefined
      ? 'none'
      : actual.join(', ')}`)
  }
  expected.forEach((value, i) => {
    if (Math.abs(actual[i] - value) >= 5e-10) {
      throw new Error(`matrix[${i}] is ${actual[i]}, not ${value}`)
    }
  })
}

/** The node with `testID` in a layout tree. */
export function findNode(nodes: LayoutTreeNode[], testID: string): LayoutTreeNode | null {
  for (const node of nodes) {
    if (node.testID === testID) {
      return node
    }
    const found = findNode(node.children, testID)
    if (found !== null) {
      return found
    }
  }
  return null
}

/** The view type of the node with `testID` in a layout tree. */
export function findType(nodes: LayoutTreeNode[], testID: string): string | null {
  return findNode(nodes, testID)?.type ?? null
}

/** What `console.warn` says while `fn` runs. (The apps a test opens run on engines of their own: their warnings are not seen here.) */
export function warningsOf(fn: () => void): string[] {
  const lines: string[] = []
  const warn = console.warn
  console.warn = (...args: unknown[]) => {
    lines.push(args.map(String).join(' '))
  }
  try {
    fn()
  }
  finally {
    console.warn = warn
  }
  return lines
}

// --- Pixels ------------------------------------------------------------------

/** A box of the viewport, in points from its top left corner. */
export type Box = Pick<ViewLayout, 'x' | 'y' | 'width' | 'height'>

export type RGBA = readonly [number, number, number, number]

export const WHITE: RGBA = [255, 255, 255, 255]

/** How many pixels of a box differ from the background, and how many of them are of another color than the ink. */
export interface Ink {
  /** Pixels that differ from the background by more than the tolerance. */
  painted: number
  /** Painted pixels that are not the ink, solid or blended into the background: a color of the icon's own. */
  other: number
}

/** A picture of an app: its pixels, and how many of them a point is. */
export interface Picture {
  /** The picture's size in pixels. */
  readonly width: number
  readonly height: number
  /** Pixels per point of the viewport. */
  readonly scale: number
  /** The pixel at a point of the viewport; `null` outside. */
  readonly at: (x: number, y: number) => RGBA | null
  /** The pixel at the middle of `box`; `null` when the box has none in the picture. */
  readonly colorOf: (box: Box) => RGBA | null
  /** What `box` holds, beside `background`: see {@link Ink}. */
  readonly ink: (box: Box, background: RGBA, ink: RGBA, tolerance?: number) => Ink
}

/** The picture's `png` bytes as a document, or `null` when it is none this reads: 8-bit RGB or RGBA. */
interface Header {
  readonly width: number
  readonly height: number
  /** Channels a pixel: 3 (RGB) or 4 (RGBA). */
  readonly channels: number
  readonly zipped: Uint8Array
}

const PNG_SIGNATURE = [137, 80, 78, 71, 13, 10, 26, 10]

function readHeader(png: Uint8Array): Header | null {
  if (png.length < 8 || PNG_SIGNATURE.some((byte, i) => png[i] !== byte)) {
    return null
  }
  const view = new DataView(png.buffer, png.byteOffset, png.byteLength)
  let width = 0
  let height = 0
  let channels = 0
  const parts: Uint8Array[] = []
  for (let pos = 8; pos + 12 <= png.length; pos += 12 + view.getUint32(pos)) {
    const type = String.fromCharCode(png[pos + 4], png[pos + 5], png[pos + 6], png[pos + 7])
    const length = view.getUint32(pos)
    const body = png.subarray(pos + 8, pos + 8 + length)
    if (type === 'IHDR') {
      width = view.getUint32(pos + 8)
      height = view.getUint32(pos + 12)
      const depth = body[8]
      // 2 is RGB, 6 is RGBA; a palette, grayscale or 16-bit picture is not read.
      channels = depth === 8 && body[9] === 6
        ? 4
        : depth === 8 && body[9] === 2
          ? 3
          : 0
    }
    else if (type === 'IDAT') {
      parts.push(body)
    }
    else if (type === 'IEND') {
      break
    }
  }
  if (width === 0 || height === 0 || channels === 0) {
    return null
  }
  const zipped = new Uint8Array(parts.reduce((n, part) => n + part.length, 0))
  let at = 0
  for (const part of parts) {
    zipped.set(part, at)
    at += part.length
  }
  return { width, height, channels, zipped }
}

/** The predictor of the Paeth filter for these neighbors: the nearest of `a` (left), `b` (up) and `c` (up left). */
function paeth(a: number, b: number, c: number): number {
  const p = a + b - c
  const pa = Math.abs(p - a)
  const pb = Math.abs(p - b)
  const pc = Math.abs(p - c)
  return pa <= pb && pa <= pc
    ? a
    : pb <= pc
      ? b
      : c
}

/** Rows between two yields while unfiltering: a whole picture at once is more than a call may take. */
const ROWS_PER_YIELD = 32

/** `zipped` unfiltered, as the picture's RGBA pixels: 4 bytes each, rows from the top. */
async function pixels(header: Header, app: App): Promise<Uint8Array> {
  const { width, height, channels, zipped } = header
  const raw = new Uint8Array(inflateSync(zipped))
  const stride = width * channels
  const rgba = new Uint8Array(width * height * 4)
  let previous = new Uint8Array(stride)
  for (let row = 0; row < height; row++) {
    if (row % ROWS_PER_YIELD === ROWS_PER_YIELD - 1) {
      await app.wait(0)
    }
    const start = row * (stride + 1)
    const filter = raw[start]
    const line = raw.subarray(start + 1, start + 1 + stride)
    for (let i = 0; i < stride; i++) {
      const left = i >= channels
        ? line[i - channels]
        : 0
      const up = previous[i]
      let add = 0
      if (filter === 1) {
        add = left
      }
      else if (filter === 2) {
        add = up
      }
      else if (filter === 3) {
        add = (left + up) >> 1
      }
      else if (filter === 4) {
        add = paeth(left, up, i >= channels
          ? previous[i - channels]
          : 0)
      }
      line[i] = (line[i] + add) & 0xFF
    }
    const out = row * width * 4
    for (let x = 0; x < width; x++) {
      for (let c = 0; c < 3; c++) {
        rgba[out + x * 4 + c] = line[x * channels + c]
      }
      rgba[out + x * 4 + 3] = channels === 4
        ? line[x * channels + 3]
        : 255
    }
    previous = line
  }
  return rgba
}

/** A headless run's reason for having no picture: it names the way out. */
const NO_PICTURE = 'a screenshot needs a real platform'

/**
 * The app's picture, as a target that draws it takes it (`nsh test --target
 * macos`), for a viewport of `viewport` points; `null` on a headless run,
 * which draws nothing.
 */
export async function picture(app: App, viewport: Box): Promise<Picture | null> {
  let png: Uint8Array
  try {
    png = await app.screenshot()
  }
  catch (error) {
    if (error instanceof Error && error.message.includes(NO_PICTURE)) {
      return null
    }
    throw error
  }
  const header = readHeader(png)
  if (header === null) {
    return null
  }
  const rgba = await pixels(header, app)
  const { width, height } = header
  const scale = width / viewport.width
  const at = (x: number, y: number): RGBA | null => {
    const px = Math.floor(x * scale)
    const py = Math.floor(y * scale)
    if (px < 0 || py < 0 || px >= width || py >= height) {
      return null
    }
    const i = (py * width + px) * 4
    return [
      rgba[i],
      rgba[i + 1],
      rgba[i + 2],
      rgba[i + 3],
    ]
  }
  const colorOf = (box: Box): RGBA | null => at(box.x + box.width / 2, box.y + box.height / 2)
  const ink = (box: Box, background: RGBA, inkColor: RGBA, tolerance = 16): Ink => {
    const dx = inkColor[0] - background[0]
    const dy = inkColor[1] - background[1]
    const dz = inkColor[2] - background[2]
    const lengthSquared = dx * dx + dy * dy + dz * dz
    let painted = 0
    let other = 0
    const x0 = Math.max(0, Math.floor(box.x * scale))
    const y0 = Math.max(0, Math.floor(box.y * scale))
    const x1 = Math.min(width, Math.ceil((box.x + box.width) * scale))
    const y1 = Math.min(height, Math.ceil((box.y + box.height) * scale))
    for (let py = y0; py < y1; py++) {
      for (let px = x0; px < x1; px++) {
        const i = (py * width + px) * 4
        const r = rgba[i]
        const g = rgba[i + 1]
        const b = rgba[i + 2]
        if (Math.max(Math.abs(r - background[0]), Math.abs(g - background[1]), Math.abs(b - background[2])) <= tolerance) {
          continue
        }
        painted++
        // How far the pixel is from the segment between the background and the ink: an antialiased edge lies on it.
        const t = lengthSquared === 0
          ? 0
          : Math.min(1, Math.max(0, ((r - background[0]) * dx + (g - background[1]) * dy + (b - background[2]) * dz) / lengthSquared))
        if (Math.max(Math.abs(r - background[0] - t * dx), Math.abs(g - background[1] - t * dy), Math.abs(b - background[2] - t * dz)) > tolerance) {
          other++
        }
      }
    }
    return { painted, other }
  }
  return {
    width,
    height,
    scale,
    at,
    colorOf,
    ink,
  }
}

/** How many times a picture is read again while something is still missing. */
const READS_AT_MOST = 3

/**
 * What is still off in the app's picture once it holds still: a target that
 * draws takes a frame or more to draw every canvas, so `read` runs again,
 * after a pause, while it names what is missing. `null` when all is as it
 * should be, and on a headless run, which draws nothing.
 */
export async function whenDrawn(app: App, viewport: Box, read: (shot: Picture) => string | null): Promise<string | null> {
  let problem: string | null = null
  for (let attempt = 0; attempt < READS_AT_MOST; attempt++) {
    const shot = await picture(app, viewport)
    if (shot === null) {
      return null
    }
    problem = read(shot)
    if (problem === null) {
      return null
    }
    await app.wait(200)
  }
  return problem
}

/** The greatest difference of two colors' channels. */
export function colorDistance(a: RGBA, b: RGBA): number {
  return Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1]), Math.abs(a[2] - b[2]))
}

/** Fails when two colors differ by more than `tolerance` in a channel. */
export function expectColor(actual: RGBA | null, expected: RGBA, tolerance = 12): void {
  if (actual === null) {
    throw new Error(`no pixel there, expected ${expected.join(', ')}`)
  }
  if (colorDistance(actual, expected) > tolerance) {
    throw new Error(`the color is ${actual.join(', ')}, not ${expected.join(', ')} within ${tolerance}`)
  }
}

/** The box moved to a point of it: `dx` and `dy` from its top left corner, in points. */
export function pointOf(box: Box, dx: number, dy: number): { x: number, y: number } {
  return { x: box.x + dx, y: box.y + dy }
}
