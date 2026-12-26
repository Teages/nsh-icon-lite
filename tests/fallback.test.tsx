/**
 * The fallback side of nsh-icon-lite: the once-per-icon console warning, the
 * switch that turns warnings off and on, and how an SVG is prepared for the
 * `<Image>` fallback (`rewriteStrokeWidth`, `toSvgDataUri`).
 */
import {
  decodeSvgDataUri,
  isFallbackWarningEnabled,
  resetFallbackWarnings,
  rewriteStrokeWidth,
  setFallbackWarning,
  toSvgDataUri,
  warnFallbackOnce,
} from 'nsh-icon-lite'
import { beforeEach, expect, test } from 'nsh/test'
import { DOT, fallback, SVG, warningsOf } from './helpers'

beforeEach(() => {
  resetFallbackWarnings()
  setFallbackWarning(true)
})

// --- Warnings -----------------------------------------------------------------

test('a fallback is warned about once, per icon and reason', () => {
  const first = fallback(SVG(`<linearGradient id="g" />${DOT}`))
  const otherIcon = fallback(SVG('<linearGradient id="g" /><rect width="1" height="1" />'))
  const otherReason = fallback(SVG(`<filter id="f" />${DOT}`))
  const lines = warningsOf(() => {
    warnFallbackOnce(first.warningKey, first.reason)
    warnFallbackOnce(first.warningKey, first.reason)
    warnFallbackOnce(first.warningKey, first.reason)
  })
  expect(lines).toHaveLength(1)
  expect(lines[0]).toContain('[nsh-icon-lite]')
  expect(lines[0]).toContain(first.reason)
  expect(lines[0]).toContain('<Image>')
  expect(lines[0]).toContain('native-shell/nsh-icon')
  expect(lines[0]).toContain('setFallbackWarning(false)')

  // Another icon, or another reason, is its own warning; the first stays silent.
  expect(warningsOf(() => warnFallbackOnce(otherIcon.warningKey, otherIcon.reason))).toHaveLength(1)
  expect(warningsOf(() => warnFallbackOnce(otherReason.warningKey, otherReason.reason))).toHaveLength(1)
  expect(warningsOf(() => warnFallbackOnce(first.warningKey, first.reason))).toHaveLength(0)
})

test('warnings can be turned off, and turn back on with every icon new', () => {
  expect(isFallbackWarningEnabled()).toBe(true)
  const key = fallback(SVG(`<filter id="f" />${DOT}`)).warningKey
  expect(warningsOf(() => warnFallbackOnce(key, 'a reason'))).toHaveLength(1)

  setFallbackWarning(false)
  expect(isFallbackWarningEnabled()).toBe(false)
  const silent = fallback(SVG(`<mask id="m" />${DOT}`))
  expect(warningsOf(() => warnFallbackOnce(silent.warningKey, silent.reason))).toHaveLength(0)
  expect(warningsOf(() => warnFallbackOnce(key, 'a reason'))).toHaveLength(0)

  setFallbackWarning(true)
  expect(isFallbackWarningEnabled()).toBe(true)
  // The icon warned about before stays so; one silenced was never warned about.
  expect(warningsOf(() => warnFallbackOnce(key, 'a reason'))).toHaveLength(0)
  expect(warningsOf(() => warnFallbackOnce(silent.warningKey, silent.reason))).toHaveLength(1)

  resetFallbackWarnings()
  expect(warningsOf(() => warnFallbackOnce(key, 'a reason'))).toHaveLength(1)
})

// --- The <Image> fallback ------------------------------------------------------

test('a stroke width is rewritten into the SVG the fallback image shows', () => {
  const lucide = '<svg xmlns=\'http://www.w3.org/2000/svg\' stroke="currentColor" stroke-width=\'2\'><path d="M0 0"/><path stroke="red" style="fill: none; stroke-width:1.5px"/><g fill="none"/><path stroke="none" stroke-width="3"/></svg>'
  expect(rewriteStrokeWidth(lucide, 1.5)).toBe(
    '<svg xmlns=\'http://www.w3.org/2000/svg\' stroke="currentColor" stroke-width="1.5"><path d="M0 0"/><path stroke="red" style="fill: none; stroke-width:1.5"/><g fill="none"/><path stroke="none" stroke-width="1.5"/></svg>',
  )
  // An element that strokes without a width of its own is given one; what does not stroke is left alone.
  expect(rewriteStrokeWidth('<svg fill="none"><g stroke="#000"><path stroke-width="1"/><path fill="red"/><path/></g></svg>', 3)).toBe(
    '<svg fill="none"><g stroke="#000" stroke-width="3"><path stroke-width="3"/><path fill="red"/><path/></g></svg>',
  )
  expect(rewriteStrokeWidth('<svg><path style="stroke: blue"/></svg>', 2.5)).toBe('<svg><path style="stroke: blue" stroke-width="2.5"/></svg>')
  // Nothing to change gives the same string; a width that is not a positive number changes nothing.
  const plain = SVG(DOT)
  expect(rewriteStrokeWidth(plain, 2)).toBe(plain)
  const stroked = SVG('<path d="M0 0h1v1z" fill="none" stroke="red" stroke-width="2" />')
  expect(rewriteStrokeWidth(stroked, 2)).toBe(stroked)
  expect(rewriteStrokeWidth(stroked, 0)).toBe(stroked)
  expect(rewriteStrokeWidth(stroked, Number.NaN)).toBe(stroked)
  expect(rewriteStrokeWidth(stroked, -1)).toBe(stroked)
})

test('a stroke width attribute is rewritten whether single-quoted, unquoted or on the root <svg>', () => {
  expect(rewriteStrokeWidth('<svg stroke="currentColor" stroke-width=\'2\'><path d="M0 0"/></svg>', 1.5))
    .toBe('<svg stroke="currentColor" stroke-width="1.5"><path d="M0 0"/></svg>')
  expect(rewriteStrokeWidth('<svg stroke="currentColor" stroke-width=2><path d="M0 0"/></svg>', 1.5))
    .toBe('<svg stroke="currentColor" stroke-width="1.5"><path d="M0 0"/></svg>')
  expect(rewriteStrokeWidth('<svg stroke-width="2"><path d="M0 0"/></svg>', 2.5))
    .toBe('<svg stroke-width="2.5"><path d="M0 0"/></svg>')
})

test('a self-closing tag stays self-closing and end tags are not rewritten', () => {
  expect(rewriteStrokeWidth('<svg><path stroke="red" stroke-width="2" /></svg>', 3))
    .toBe('<svg><path stroke="red" stroke-width="3"/></svg>')
  expect(rewriteStrokeWidth('<svg><path stroke="red" /></svg>', 3))
    .toBe('<svg><path stroke="red" stroke-width="3"/></svg>')
  expect(rewriteStrokeWidth('<svg><g stroke="red" stroke-width="2"></g></svg>', 3))
    .toBe('<svg><g stroke="red" stroke-width="3"></g></svg>')
})

test('a <g stroke> takes the width without changing a child that has no stroke of its own', () => {
  expect(rewriteStrokeWidth('<svg><g stroke="#000"><path d="M0 0"/><path fill="red"/></g></svg>', 2.5))
    .toBe('<svg><g stroke="#000" stroke-width="2.5"><path d="M0 0"/><path fill="red"/></g></svg>')
})

test('a stroke-width in style is rewritten, dropping its px unit', () => {
  expect(rewriteStrokeWidth('<svg><path style="stroke: red; stroke-width: 2px"></path></svg>', 1.5))
    .toBe('<svg><path style="stroke: red; stroke-width:1.5"></path></svg>')
})

test('a strokeWidth that is not positive returns the same SVG string', () => {
  const svg = '<svg><path stroke="red" stroke-width="2" /></svg>'
  expect(rewriteStrokeWidth(svg, 0)).toBe(svg)
  expect(rewriteStrokeWidth(svg, Number.NaN)).toBe(svg)
  expect(rewriteStrokeWidth(svg, -1)).toBe(svg)
})

test('an SVG becomes the data: URI an image shows', () => {
  const uri = toSvgDataUri(SVG(DOT))
  expect(uri.startsWith('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22')).toBe(true)
  expect(uri.startsWith('data:image/svg+xml,')).toBe(true)
  expect(decodeSvgDataUri(uri)).toBe(SVG(DOT))
})

test('a data: URI round-trips an SVG with #, quotes and CJK characters', () => {
  const svg = SVG(`<title>图标 #1</title><path d="M0 0h1v1z" fill="#22c55e" />`)
  const uri = toSvgDataUri(svg)
  expect(uri.startsWith('data:image/svg+xml,')).toBe(true)
  expect(decodeSvgDataUri(uri)).toBe(svg)
})
