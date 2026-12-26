/**
 * Draws a `VectorIcon` (the SVG subset {@link ../svg-parser} reads) with the
 * Canvas 2D API, at the size the `<Canvas>` gives: the `viewBox` is mapped
 * onto the canvas as `preserveAspectRatio` says, and each command is replayed
 * with its own transform, paints and stroke.
 */
import type { CanvasRenderingContext2D } from 'nsh'
import type { AspectRatio, Matrix2D, VectorDrawCommand, VectorIcon, VectorShape, ViewBox } from './types'
import { Path2D } from 'nsh'

/** The most parsed paths kept; the least recently used leave first. */
const PATH_CACHE_LIMIT = 1024

/**
 * Path geometry by `d`, so an icon's paths are parsed by the platform once
 * however many views draw them.
 */
const paths = new Map<string, Path2D>()

function path2d(d: string): Path2D {
  const hit = paths.get(d)
  if (hit !== undefined) {
    // Most recently used last: the first entry is the one to evict.
    paths.delete(d)
    paths.set(d, hit)
    return hit
  }
  const path = new Path2D(d)
  paths.set(d, path)
  if (paths.size > PATH_CACHE_LIMIT) {
    const oldest = paths.keys().next().value
    if (oldest !== undefined) {
      paths.delete(oldest)
    }
  }
  return path
}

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

function align(alignment: AspectRatio['alignX'], free: number): number {
  if (alignment === 'min') {
    return 0
  }
  if (alignment === 'max') {
    return free
  }
  return free / 2
}

/**
 * The transform that maps the `viewBox`'s user space onto a `width` ×
 * `height` canvas, as `preserveAspectRatio` places it.
 */
function fitViewBox(viewBox: ViewBox, aspectRatio: AspectRatio, width: number, height: number): Matrix2D {
  const scaleX = width / viewBox.width
  const scaleY = height / viewBox.height
  let sx = scaleX
  let sy = scaleY
  let tx = 0
  let ty = 0
  if (aspectRatio.alignX !== null && aspectRatio.alignY !== null) {
    // `meet` fits the whole box, `slice` fills the canvas with it: one scale for both axes.
    const scale = aspectRatio.meetOrSlice === 'slice'
      ? Math.max(scaleX, scaleY)
      : Math.min(scaleX, scaleY)
    sx = sy = scale
    tx = align(aspectRatio.alignX, width - viewBox.width * scale)
    ty = align(aspectRatio.alignY, height - viewBox.height * scale)
  }
  return [
    sx,
    0,
    0,
    sy,
    tx - viewBox.x * sx,
    ty - viewBox.y * sy,
  ]
}

/**
 * Draws `vector` into the `width` × `height` canvas of `cx`. `strokeWidth`
 * overrides the stroke width of every stroked shape, in the `viewBox`'s units.
 */
export function drawVectorIcon(
  cx: CanvasRenderingContext2D,
  vector: VectorIcon,
  width: number,
  height: number,
  strokeWidth?: number,
): void {
  const { viewBox, aspectRatio, commands } = vector
  if (commands.length === 0 || !(width > 0) || !(height > 0)) {
    return
  }
  cx.save()
  const base = fitViewBox(viewBox, aspectRatio, width, height)
  // As an <svg> does, the icon shows within its viewBox: what leaves it is cut off.
  // The box is in user units, wherever its corner is, so it is drawn through the transform.
  cx.setTransform(base[0], base[1], base[2], base[3], base[4], base[5])
  cx.beginPath()
  cx.rect(viewBox.x, viewBox.y, viewBox.width, viewBox.height)
  cx.clip()
  for (const command of commands) {
    const m = command.transform === undefined
      ? base
      : multiply(base, command.transform)
    cx.setTransform(m[0], m[1], m[2], m[3], m[4], m[5])
    drawCommand(cx, command, strokeWidth)
  }
  cx.restore()
}

function drawCommand(cx: CanvasRenderingContext2D, command: VectorDrawCommand, strokeWidth: number | undefined): void {
  const { shape } = command
  // A line has no area to fill.
  if (command.fill !== null && shape.kind !== 'line') {
    cx.globalAlpha = command.fillOpacity * command.opacity
    cx.fillStyle = command.fill
    fillShape(cx, shape, command.fillRule)
  }
  if (command.stroke !== null) {
    const lineWidth = strokeWidth ?? command.strokeWidth
    if (lineWidth > 0) {
      cx.globalAlpha = command.strokeOpacity * command.opacity
      cx.strokeStyle = command.stroke
      cx.lineWidth = lineWidth
      cx.lineCap = command.strokeLinecap
      cx.lineJoin = command.strokeLinejoin
      cx.miterLimit = command.strokeMiterlimit
      if (command.strokeDasharray !== null) {
        cx.setLineDash([...command.strokeDasharray])
        cx.lineDashOffset = command.strokeDashoffset
      }
      else {
        cx.setLineDash([])
        cx.lineDashOffset = 0
      }
      strokeShape(cx, shape)
    }
  }
}

function fillShape(cx: CanvasRenderingContext2D, shape: VectorShape, rule: 'nonzero' | 'evenodd'): void {
  if (shape.kind === 'path') {
    cx.fill(path2d(shape.d), rule)
    return
  }
  cx.beginPath()
  if (buildShape(cx, shape)) {
    if (rule === 'evenodd') {
      cx.fill('evenodd')
    }
    else {
      cx.fill()
    }
  }
}

function strokeShape(cx: CanvasRenderingContext2D, shape: VectorShape): void {
  if (shape.kind === 'path') {
    cx.stroke(path2d(shape.d))
    return
  }
  cx.beginPath()
  if (buildShape(cx, shape)) {
    cx.stroke()
  }
}

/**
 * Adds `shape` to the context's current path. Returns whether it added
 * anything (a polygon of one point draws nothing).
 */
function buildShape(cx: CanvasRenderingContext2D, shape: VectorShape): boolean {
  switch (shape.kind) {
    case 'rect':
      if (shape.rx > 0 || shape.ry > 0) {
        if (shape.rx === shape.ry) {
          cx.roundRect(shape.x, shape.y, shape.width, shape.height, shape.rx)
          return true
        }
        roundedRect(cx, shape.x, shape.y, shape.width, shape.height, shape.rx, shape.ry)
      }
      else {
        cx.rect(shape.x, shape.y, shape.width, shape.height)
      }
      return true
    case 'circle':
      cx.arc(shape.cx, shape.cy, shape.r, 0, 2 * Math.PI)
      return true
    case 'ellipse':
      cx.ellipse(shape.cx, shape.cy, shape.rx, shape.ry, 0, 0, 2 * Math.PI)
      return true
    case 'line':
      cx.moveTo(shape.x1, shape.y1)
      cx.lineTo(shape.x2, shape.y2)
      return true
    case 'poly': {
      const { points } = shape
      if (points.length < 4) {
        return false
      }
      cx.moveTo(points[0], points[1])
      for (let i = 2; i < points.length; i += 2) {
        cx.lineTo(points[i], points[i + 1])
      }
      if (shape.closed) {
        cx.closePath()
      }
      return true
    }
  }
  return false
}

const HALF_PI = Math.PI / 2

/**
 * A rectangle with elliptical corners, as SVG draws it: from the top edge's
 * end clockwise around the four arcs (a circular corner would be `roundRect`).
 */
function roundedRect(cx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, rx: number, ry: number): void {
  const right = x + width
  const bottom = y + height
  cx.moveTo(x + rx, y)
  cx.lineTo(right - rx, y)
  cx.ellipse(right - rx, y + ry, rx, ry, 0, -HALF_PI, 0)
  cx.lineTo(right, bottom - ry)
  cx.ellipse(right - rx, bottom - ry, rx, ry, 0, 0, HALF_PI)
  cx.lineTo(x + rx, bottom)
  cx.ellipse(x + rx, bottom - ry, rx, ry, 0, HALF_PI, 2 * HALF_PI)
  cx.lineTo(x, y + ry)
  cx.ellipse(x + rx, y + ry, rx, ry, 0, 2 * HALF_PI, 3 * HALF_PI)
  cx.closePath()
}
