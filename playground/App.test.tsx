import type { IconResolveResult, VectorIcon } from 'nsh-icon-lite'
import type { LayoutTreeNode } from 'nsh/test'
import {
  decodeSvgDataUri,
  iconifyToSvg,
  isFallbackWarningEnabled,
  resetFallbackWarnings,
  resolveIcon,
  rewriteStrokeWidth,
  setFallbackWarning,
  toSvgDataUri,
  warnFallbackOnce,
} from 'nsh-icon-lite'
import { beforeEach, expect, open, test } from 'nsh/test'

type Fallback = Extract<IconResolveResult, { mode: 'image' }>
type IconInput = Parameters<typeof resolveIcon>[0]

const SVG = (body: string, attrs = 'viewBox="0 0 24 24"'): string => `<svg xmlns="http://www.w3.org/2000/svg" ${attrs}>${body}</svg>`
const DOT = '<path fill="currentColor" d="M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20z" />'
const DEFS = '<defs><linearGradient id="g" /></defs>'
const GRADIENT = '<defs><linearGradient id="g"><stop offset="0" stop-color="red" /></linearGradient></defs>'

/** What the Canvas draws an SVG as; fails the test when it falls back. */
function vector(svg: string): VectorIcon {
  const result = resolveIcon(svg)
  if (result.mode !== 'canvas') {
    throw new Error(`expected the Canvas to draw this SVG, but it fell back: ${result.reason}`)
  }
  return result.vector
}

/** What makes an icon fall back to `<Image>`; fails the test when the Canvas draws it. */
function fallback(input: IconInput): Fallback {
  const result = resolveIcon(input)
  if (result.mode !== 'image') {
    throw new Error('expected this icon to fall back to <Image>, but the Canvas draws it')
  }
  return result
}

function expectMatrix(actual: readonly number[] | undefined, expected: readonly number[]): void {
  expect(actual).toHaveLength(expected.length)
  expected.forEach((value, i) => expect(actual![i]).toBeCloseTo(value, 9))
}

/** The view type of the node with `testID` in a layout tree. */
function findType(nodes: LayoutTreeNode[], testID: string): string | null {
  for (const node of nodes) {
    if (node.testID === testID) {
      return node.type
    }
    const found = findType(node.children, testID)
    if (found !== null) {
      return found
    }
  }
  return null
}

/** What `console.warn` says while `fn` runs. */
function warningsOf(fn: () => void): string[] {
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

beforeEach(() => {
  resetFallbackWarnings()
  setFallbackWarning(true)
})

// --- Iconify icons ------------------------------------------------------------

test('an Iconify icon is an SVG document with Iconify\'s defaults', () => {
  expect(iconifyToSvg({ body: '<path id="a" />' })).toBe(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path id="a" /></svg>',
  )
  expect(iconifyToSvg({
    body: 'x',
    left: 2,
    top: 3,
    width: 20,
    height: 10,
  })).toBe(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="2 3 20 10">x</svg>',
  )
})

test('an Iconify icon\'s flips and rotation become a transform group', () => {
  const box = {
    left: 1,
    top: 2,
    width: 20,
    height: 10,
  }
  expect(iconifyToSvg({ body: 'x', ...box, hFlip: true })).toBe(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 10"><g transform="translate(21 -2) scale(-1 1)">x</g></svg>',
  )
  expect(iconifyToSvg({ body: 'x', ...box, vFlip: true })).toBe(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 10"><g transform="translate(-1 12) scale(1 -1)">x</g></svg>',
  )
  // Both flips are a half turn.
  expect(iconifyToSvg({
    body: 'x',
    ...box,
    hFlip: true,
    vFlip: true,
  })).toBe(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="1 2 20 10"><g transform="rotate(180 11 7)">x</g></svg>',
  )
  // A quarter turn swaps the box and turns about its center.
  expect(iconifyToSvg({ body: 'x', ...box, rotate: 1 })).toBe(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="2 1 10 20"><g transform="rotate(90 7 7)">x</g></svg>',
  )
  expect(iconifyToSvg({ body: 'x', ...box, rotate: 3 })).toBe(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="2 1 10 20"><g transform="rotate(-90 11 11)">x</g></svg>',
  )
  expect(iconifyToSvg({ body: 'x', ...box, rotate: 4 })).toBe(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="1 2 20 10">x</svg>',
  )
  expect(iconifyToSvg({ body: 'x', ...box, rotate: -1 })).toBe(iconifyToSvg({ body: 'x', ...box, rotate: 3 }))
  expect(iconifyToSvg({ body: 'x', ...box, rotate: -3 })).toBe(iconifyToSvg({ body: 'x', ...box, rotate: 1 }))
})

test('an Iconify icon resolves with its box and transform', () => {
  const plain = vector(iconifyToSvg({ body: DOT, width: 24, height: 24 }))
  expect(plain.viewBox).toEqual({ x: 0, y: 0, width: 24, height: 24 })
  expect(plain.commands).toHaveLength(1)
  expect(plain.commands[0].transform).toBeUndefined()

  // `rotate(90 7 7)` on a 20×10 box at (1, 2) moves its corners onto the 10×20 box at (2, 1).
  const turned = vector(iconifyToSvg({
    body: DOT,
    left: 1,
    top: 2,
    width: 20,
    height: 10,
    rotate: 1,
  }))
  expect(turned.viewBox).toEqual({ x: 2, y: 1, width: 10, height: 20 })
  expectMatrix(turned.commands[0].transform, [0, 1, -1, 0, 14, 0])

  const flipped = vector(iconifyToSvg({
    body: DOT,
    left: 1,
    top: 2,
    width: 20,
    height: 10,
    hFlip: true,
  }))
  expect(flipped.viewBox).toEqual({ x: 0, y: 0, width: 20, height: 10 })
  expectMatrix(flipped.commands[0].transform, [-1, 0, 0, 1, 21, -2])

  // The document an Iconify icon resolves to is the one `iconifyToSvg` builds.
  expect(resolveIcon({ body: DOT, width: 24, height: 24 })).toMatchObject({
    mode: 'canvas',
    svg: iconifyToSvg({ body: DOT, width: 24, height: 24 }),
  })
})

// --- data: URIs ---------------------------------------------------------------

const CIRCLE_SVG = SVG('<circle cx="12" cy="12" r="10" fill="#22c55e" />')
const CIRCLE_BASE64 = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iMTAiIGZpbGw9IiMyMmM1NWUiIC8+PC9zdmc+'

test('a data: URI decodes, percent-encoded or base64', () => {
  const percent = `data:image/svg+xml,${encodeURIComponent(CIRCLE_SVG)}`
  expect(decodeSvgDataUri(percent)).toBe(CIRCLE_SVG)
  expect(decodeSvgDataUri(CIRCLE_BASE64)).toBe(CIRCLE_SVG)
  expect(decodeSvgDataUri(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(CIRCLE_SVG)}`)).toBe(CIRCLE_SVG)
  // A `charset` parameter before `;base64`, and line breaks in the base64.
  const payload = CIRCLE_BASE64.slice('data:image/svg+xml;base64,'.length)
  expect(decodeSvgDataUri(`data:image/svg+xml;charset=utf-8;base64,${payload.slice(0, 30)}\n${payload.slice(30)}`)).toBe(CIRCLE_SVG)
  // UTF-8 in a base64 payload survives the decoding.
  const label = SVG('<title>图标</title>')
  const bytes = new TextEncoder().encode(label)
  expect(decodeSvgDataUri(`data:image/svg+xml;base64,${btoa(String.fromCharCode(...bytes))}`)).toBe(label)
})

test('what is not an SVG data: URI does not decode', () => {
  expect(decodeSvgDataUri('data:image/png;base64,iVBORw0KGgo=')).toBeNull()
  expect(decodeSvgDataUri(CIRCLE_SVG)).toBeNull()
  expect(decodeSvgDataUri('data:image/svg+xml,%E0%A4%A')).toBeNull()
  expect(decodeSvgDataUri('data:image/svg+xml')).toBeNull()
})

test('an icon comes from a data: URI as from its markup', () => {
  const fromMarkup = vector(CIRCLE_SVG)
  const percent = vector(`data:image/svg+xml,${encodeURIComponent(CIRCLE_SVG)}`)
  const base64 = vector(CIRCLE_BASE64)
  expect(percent.commands).toEqual(fromMarkup.commands)
  expect(base64.commands).toEqual(fromMarkup.commands)
  expect(percent.viewBox).toEqual(fromMarkup.viewBox)
  // The same document is parsed once, however it is given.
  expect(resolveIcon(CIRCLE_BASE64)).toBe(resolveIcon(CIRCLE_BASE64))
  expect(resolveIcon(CIRCLE_BASE64)).toBe(resolveIcon(`data:image/svg+xml,${encodeURIComponent(CIRCLE_SVG)}`))
  expect(resolveIcon(CIRCLE_BASE64)).toBe(resolveIcon(CIRCLE_SVG))
})

// --- Shapes -------------------------------------------------------------------

test('every shape an icon uses becomes a draw command', () => {
  const { viewBox, aspectRatio, commands } = vector(SVG(
    '<path d="M0 0h1v1z" fill="red" />'
    + '<rect x="1" y="2" width="10" height="6" rx="2" ry="9" />'
    + '<rect width="10" height="6" rx="4" />'
    + '<rect width="0" height="6" />'
    + '<circle cx="3" cy="4" r="5" />'
    + '<ellipse cx="3" cy="4" rx="5" ry="6" />'
    + '<line x1="1" y1="2" x2="3" y2="4" stroke="blue" />'
    + '<polyline points="1,2 3,4 5 6" fill="none" stroke="black" />'
    + '<polygon points="1 2, 3 4 5,6" />'
    + '<path />',
  ))
  expect(viewBox).toEqual({ x: 0, y: 0, width: 24, height: 24 })
  expect(aspectRatio).toEqual({ alignX: 'mid', alignY: 'mid', meetOrSlice: 'meet' })
  expect(commands.map(command => command.shape)).toEqual([
    { kind: 'path', d: 'M0 0h1v1z' },
    {
      kind: 'rect',
      x: 1,
      y: 2,
      width: 10,
      height: 6,
      rx: 2,
      ry: 3,
    },
    {
      kind: 'rect',
      x: 0,
      y: 0,
      width: 10,
      height: 6,
      rx: 4,
      ry: 3,
    },
    { kind: 'circle', cx: 3, cy: 4, r: 5 },
    {
      kind: 'ellipse',
      cx: 3,
      cy: 4,
      rx: 5,
      ry: 6,
    },
    {
      kind: 'line',
      x1: 1,
      y1: 2,
      x2: 3,
      y2: 4,
    },
    {
      kind: 'poly',
      points: [1, 2, 3, 4, 5, 6],
      closed: false,
    },
    {
      kind: 'poly',
      points: [1, 2, 3, 4, 5, 6],
      closed: true,
    },
  ])
})

test('shapes take the SVG defaults', () => {
  const { commands } = vector(SVG('<path d="M0 0h1v1z" /><circle r="1" />'))
  expect(commands[0]).toEqual({
    shape: { kind: 'path', d: 'M0 0h1v1z' },
    transform: undefined,
    fill: '#000000',
    fillRule: 'nonzero',
    fillOpacity: 1,
    stroke: null,
    strokeWidth: 1,
    hasExplicitStrokeWidth: false,
    strokeLinecap: 'butt',
    strokeLinejoin: 'miter',
    strokeMiterlimit: 4,
    strokeDasharray: null,
    strokeDashoffset: 0,
    strokeOpacity: 1,
    opacity: 1,
  })
  // The Canvas draws no command for a shape that paints nothing.
  expect(vector(SVG('<path d="M0 0h1v1z" fill="none" /><rect width="4" height="4" fill="none" stroke="none" />')).commands).toHaveLength(0)
})

test('presentation attributes are inherited and overridden, by attribute or style', () => {
  const { commands } = vector(SVG(
    '<g fill="#f00" fill-opacity="0.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="bevel" stroke-miterlimit="8" stroke-dasharray="1 2" stroke-dashoffset="0.5" stroke-opacity="25%">'
    + '<path d="M0 0h1v1z" />'
    + '<path d="M0 0h1v1z" fill="blue" fill-rule="evenodd" style="fill: green; stroke-width: 3px" />'
    + '<path d="M0 0h1v1z" style="stroke-dasharray: none; stroke: none; fill-opacity: 200%" />'
    + '</g>',
  ))
  expect(commands[0]).toMatchObject({
    fill: '#f00',
    fillOpacity: 0.5,
    stroke: 'currentColor',
    strokeWidth: 2,
    hasExplicitStrokeWidth: true,
    strokeLinecap: 'round',
    strokeLinejoin: 'bevel',
    strokeMiterlimit: 8,
    strokeDasharray: [1, 2],
    strokeDashoffset: 0.5,
    strokeOpacity: 0.25,
  })
  // A `style` wins over the element's attributes, and the rest is inherited.
  expect(commands[1]).toMatchObject({
    fill: 'green',
    fillRule: 'evenodd',
    strokeWidth: 3,
    stroke: 'currentColor',
    strokeLinecap: 'round',
  })
  expect(commands[2]).toMatchObject({
    stroke: null,
    strokeDasharray: null,
    fillOpacity: 1,
    fill: '#f00',
  })
})

test('opacity multiplies down the groups, apart from the fill opacity', () => {
  const { commands } = vector(SVG('<g opacity="0.5"><g style="opacity: 50%"><path d="M0 0h1v1z" fill-opacity="0.8" /></g><path d="M0 0h1v1z" /></g>'))
  expect(commands[0].opacity).toBeCloseTo(0.25, 12)
  expect(commands[0].fillOpacity).toBeCloseTo(0.8, 12)
  expect(commands[1].opacity).toBe(0.5)
})

test('a dash list repeats itself when odd, and all zeros is no dash', () => {
  const { commands } = vector(SVG('<path d="M0 0h1v1z" stroke="red" stroke-dasharray="1 2 3" /><path d="M0 0h1v1z" stroke="red" stroke-dasharray="0 0" />'))
  expect(commands[0].strokeDasharray).toEqual([1, 2, 3, 1, 2, 3])
  expect(commands[1].strokeDasharray).toBeNull()
})

test('transforms accumulate through groups, with the SVG functions', () => {
  const { commands } = vector(SVG(
    '<g transform="translate(10 20) scale(2)"><path d="M0 0h1v1z" /></g>'
    + '<g transform="translate(1,2)"><g transform="rotate(90) scale(3, 4) skewX(45)"><path d="M0 0h1v1z" transform="translate(-1 -1)" /></g></g>'
    + '<path d="M0 0h1v1z" transform="matrix(1 2 3 4 5 6)" />'
    + '<path d="M0 0h1v1z" transform="rotate(-90 2 3)" />'
    + '<path d="M0 0h1v1z" transform="skewY(45)" />'
    + '<path d="M0 0h1v1z" transform="translate(10pt)" />',
  ))
  expectMatrix(commands[0].transform, [2, 0, 0, 2, 10, 20])
  // T(1,2) · R(90°) · S(3,4) · SkewX(45°) · T(-1,-1)
  expectMatrix(commands[1].transform, [0, 3, -4, 3, 5, -4])
  expectMatrix(commands[2].transform, [1, 2, 3, 4, 5, 6])
  // rotate(-90 2 3) = T(2,3) · R(-90°) · T(-2,-3)
  expectMatrix(commands[3].transform, [0, -1, 1, 0, -1, 5])
  expectMatrix(commands[4].transform, [1, 1, 0, 1, 0, 0])
  expectMatrix(commands[5].transform, [1, 0, 0, 1, 10 * 96 / 72, 0])
})

test('the viewBox and preserveAspectRatio are read', () => {
  expect(vector(SVG(DOT, 'viewBox="2 3 20 10"')).viewBox).toEqual({ x: 2, y: 3, width: 20, height: 10 })
  expect(vector(SVG(DOT, 'viewBox="2,3,20,10"')).viewBox).toEqual({ x: 2, y: 3, width: 20, height: 10 })
  expect(vector(SVG(DOT, 'viewBox="2 3 20 10" preserveAspectRatio="xMinYMax slice"')).aspectRatio).toEqual({ alignX: 'min', alignY: 'max', meetOrSlice: 'slice' })
  expect(vector(SVG(DOT, 'viewBox="2 3 20 10" preserveAspectRatio="none"')).aspectRatio).toEqual({ alignX: null, alignY: null, meetOrSlice: 'meet' })
  expect(vector(SVG(DOT, 'viewBox="2 3 20 10" preserveAspectRatio="defer xMaxYMid meet"')).aspectRatio).toEqual({ alignX: 'max', alignY: 'mid', meetOrSlice: 'meet' })
  // Without a viewBox, the width and height are the box.
  expect(vector(SVG(DOT, 'width="24px" height="36"')).viewBox).toEqual({ x: 0, y: 0, width: 24, height: 36 })
})

test('currentColor stays for the text color, unless the SVG names a color', () => {
  const literal = vector(SVG('<g stroke="currentColor" fill="none"><path d="M0 0h1v1z" fill="currentColor" /></g>'))
  expect(literal.commands[0].fill).toBe('currentColor')
  expect(literal.commands[0].stroke).toBe('currentColor')
  // Case is not significant.
  expect(vector(SVG('<path d="M0 0h1v1z" fill="CurrentColor" />')).commands[0].fill).toBe('currentColor')

  const colored = vector(SVG('<g color="#ff0000"><path d="M0 0h1v1z" fill="currentColor" /><g style="color: rgb(0, 255, 0)"><path d="M0 0h1v1z" stroke="CURRENTCOLOR" fill="currentColor" /></g></g>'))
  expect(colored.commands[0].fill).toBe('#ff0000')
  expect(colored.commands[1].fill).toBe('rgb(0, 255, 0)')
  expect(colored.commands[1].stroke).toBe('rgb(0, 255, 0)')
  // A named color, a short hex, and a transparent one pass through.
  const paints = vector(SVG('<path d="M0 0h1v1z" fill="tomato" /><path d="M0 0h1v1z" fill="#abc" stroke="rgba(0,0,0,.5)" />'))
  expect(paints.commands[0].fill).toBe('tomato')
  expect(paints.commands[1]).toMatchObject({ fill: '#abc', stroke: 'rgba(0,0,0,.5)' })
})

test('title, desc and metadata are ignored; hidden elements are not drawn', () => {
  const described = vector(SVG(`<title>A dot</title><desc>The dot</desc><metadata><rdf:RDF xmlns:rdf="x" /></metadata>${DOT}<title>After</title>`))
  expect(described.commands).toHaveLength(1)
  // What is not displayed is not drawn, and nothing in it needs checking.
  expect(vector(SVG(`<g display="none"><text>Hi</text><filter /><path d="broken" /></g>${DOT}`)).commands).toHaveLength(1)
  expect(vector(SVG(`<g style="display: none">${DOT}</g>`)).commands).toHaveLength(0)
  // An invisible element is not drawn, but a visible child of it is.
  const invisible = vector(SVG('<g visibility="hidden"><path d="M0 0h1v1z" /><g visibility="visible"><path d="M0 0h1v1z" /></g></g>'))
  expect(invisible.commands).toHaveLength(1)
})

test('a prolog, comments and entities are fine', () => {
  const body = SVG('<path d="M0 0h1v1z" fill="#f00" data-name="dot &amp; more" id="a&apos;b" />')
  const svg = `<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">\n<!-- a comment with <path /> inside -->\n${
    body}`
  const result = resolveIcon(svg)
  expect(result.mode).toBe('canvas')
  expect(result.svg).toBe(body)
  expect(vector(svg).commands[0].shape).toEqual({ kind: 'path', d: 'M0 0h1v1z' })
  // Entities in a value an icon is drawn by.
  expect(vector(SVG('<path d="M0 0h1v1z" fill="&#35;f00" id="&#x41;&#66;" />')).commands[0].fill).toBe('#f00')
})

test('a document without the SVG namespace gets one, for the renderer', () => {
  const bare = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M0 0h24v24z" /></svg>'
  const result = resolveIcon(bare)
  expect(result.mode).toBe('canvas')
  expect(result.svg).toBe(SVG('<path fill="currentColor" d="M0 0h24v24z" />'))
  expect(resolveIcon(SVG(DOT)).svg).toBe(SVG(DOT))
  // A data: URI decodes to the same document, and shares its cache entry.
  expect(resolveIcon(`data:image/svg+xml,${encodeURIComponent(bare)}`)).toBe(result)
})

// --- Fallbacks ----------------------------------------------------------------

test('what the Canvas cannot draw falls back, saying why', () => {
  expect(fallback(SVG(`<linearGradient id="g"><stop offset="0" stop-color="red" /></linearGradient>${DOT}`)).reason).toBe('unsupported element <linearGradient>')
  expect(fallback(SVG(GRADIENT + DOT)).reason).toBe('unsupported element <defs>')
  expect(fallback(SVG(`<radialGradient id="g" />${DOT}`)).reason).toBe('unsupported element <radialGradient>')
  expect(fallback(SVG(`<clipPath id="c"><rect width="1" height="1" /></clipPath>${DOT}`)).reason).toBe('unsupported element <clipPath>')
  expect(fallback(SVG('<mask id="m"><rect width="1" height="1" /></mask><path d="M0 0h1v1z" mask="url(#m)" />')).reason).toBe('unsupported element <mask>')
  expect(fallback(SVG(`<filter id="f"><feGaussianBlur stdDeviation="1" /></filter>${DOT}`)).reason).toBe('unsupported element <filter>')
  expect(fallback(SVG(`<pattern id="p" />${DOT}`)).reason).toBe('unsupported element <pattern>')
  expect(fallback(SVG(`<style>.a { fill: red }</style>${DOT}`)).reason).toBe('unsupported element <style>')
  expect(fallback(SVG('<text x="0" y="0">Hi</text>')).reason).toBe('unsupported element <text>')
  expect(fallback(SVG('<text x="0" y="0">Hi<tspan>x</tspan></text>')).reason).toBe('unsupported element <text>')
  expect(fallback(SVG(`<image href="a.png" />${DOT}`)).reason).toBe('unsupported element <image>')
  expect(fallback(SVG(`<foreignObject />${DOT}`)).reason).toBe('unsupported element <foreignObject>')
  expect(fallback(SVG(`<symbol id="s" />${DOT}`)).reason).toBe('unsupported element <symbol>')
  expect(fallback(SVG('<switch><path d="M0 0h1v1z" /></switch>')).reason).toBe('unsupported element <switch>')
  expect(fallback(SVG('<rect width="4" height="4"><animate attributeName="width" to="8" /></rect>')).reason).toBe('unsupported element <animate>')
  expect(fallback(SVG('<rect width="4" height="4"><animateTransform /></rect>')).reason).toBe('unsupported element <animateTransform>')
  expect(fallback(SVG('<rect width="4" height="4"><set /></rect>')).reason).toBe('unsupported element <set>')
  expect(fallback(SVG(`<marker id="m" />${DOT}`)).reason).toBe('unsupported element <marker>')
  expect(fallback(SVG(`<use href="#a" />${DOT}`)).reason).toBe('unsupported element <use>')
  expect(fallback(SVG(`<unknown />${DOT}`)).reason).toBe('unsupported element <unknown>')
  expect(fallback(SVG(`<PATH d="M0 0h1v1z" />${DOT}`)).reason).toBe('unsupported element <PATH>')
  expect(fallback(`<svg>${SVG(DOT)}`).reason).toBe('nested <svg> elements')
  expect(fallback(SVG(DOT) + SVG(DOT)).reason).toBe('malformed XML: content after the <svg> root (<svg>)')
})

test('unsupported paints, attributes and style properties fall back', () => {
  expect(fallback(SVG('<path d="M0 0h1v1z" fill="url(#a)" />')).reason).toBe('unsupported fill "url(#a)"')
  expect(fallback(SVG('<path d="M0 0h1v1z" stroke="url(#a)" />')).reason).toBe('unsupported stroke "url(#a)"')
  expect(fallback(SVG('<path d="M0 0h1v1z" style="fill: url(#a)" />')).reason).toBe('unsupported fill "url(#a)"')
  expect(fallback(SVG('<path d="M0 0h1v1z" fill="var(--x)" />')).reason).toBe('unsupported fill "var(--x)"')
  expect(fallback(SVG('<path d="M0 0h1v1z" fill="context-fill" />')).reason).toBe('unsupported fill "context-fill"')
  expect(fallback(SVG('<path d="M0 0h1v1z" fill="hwb(0 0% 0%)" />')).reason).toBe('unsupported fill "hwb(0 0% 0%)"')
  expect(fallback(SVG('<path d="M0 0h1v1z" color="none" />')).reason).toBe('unsupported color "none"')
  expect(fallback(SVG('<path d="M0 0h1v1z" stroke-linejoin="miter-clip" />')).reason).toBe('unsupported stroke-linejoin "miter-clip"')
  expect(fallback(SVG('<path d="M0 0h1v1z" clip-path="url(#c)" />')).reason).toBe('unsupported attribute "clip-path" on <path>')
  expect(fallback(SVG('<path d="M0 0h1v1z" mask="url(#m)" />')).reason).toBe('unsupported attribute "mask" on <path>')
  expect(fallback(SVG('<path d="M0 0h1v1z" filter="blur(1px)" />')).reason).toBe('unsupported attribute "filter" on <path>')
  expect(fallback(SVG('<path d="M0 0h1v1z" marker-end="url(#m)" />')).reason).toBe('unsupported attribute "marker-end" on <path>')
  expect(fallback(SVG('<path d="M0 0h1v1z" vector-effect="non-scaling-stroke" stroke="red" />')).reason).toBe('unsupported attribute "vector-effect" on <path>')
  expect(fallback(SVG('<path d="M0 0h1v1z" pathLength="100" />')).reason).toBe('unsupported attribute "pathLength" on <path>')
  expect(fallback(SVG(`<g mix-blend-mode="multiply">${DOT}</g>`)).reason).toBe('unsupported attribute "mix-blend-mode" on <g>')
  expect(fallback(SVG(`<g font-size="12">${DOT}</g>`)).reason).toBe('unsupported attribute "font-size" on <g>')
  expect(fallback(SVG('<path d="M0 0h1v1z" style="filter: blur(1px)" />')).reason).toBe('unsupported style property "filter"')
  expect(fallback(SVG('<path d="M0 0h1v1z" style="clip-path:url(#c)" />')).reason).toBe('unsupported style property "clip-path"')
  expect(fallback(SVG('<path d="M0 0h1v1z" style="mask:url(#m)" />')).reason).toBe('unsupported style property "mask"')
  expect(fallback(SVG('<path d="M0 0h1v1z" style="mix-blend-mode: multiply" />')).reason).toBe('unsupported style property "mix-blend-mode"')
  expect(fallback(SVG('<path d="M0 0h1v1z" style="transform: rotate(45deg)" />')).reason).toBe('unsupported style property "transform"')
  expect(fallback(SVG('<path d="M0 0h1v1z" style="paint-order: stroke" />')).reason).toBe('unsupported style property "paint-order"')
  expect(fallback(SVG('<path d="M0 0h1v1z" style="fill red" />')).reason).toBe('unsupported style "fill red"')
  // An empty declaration is nothing.
  expect(vector(SVG('<path d="M0 0h1v1z" style="fill: red; ;stroke: blue" />')).commands[0].stroke).toBe('blue')
  // What changes nothing an icon draws is fine wherever it is.
  expect(vector(SVG('<g inkscape:label="Layer" class="a" xml:space="preserve" style="pointer-events: none; font-size: 12px; -webkit-user-select: none" aria-hidden="true"><path d="M0 0h1v1z" style="cursor: hand" data-x="1" clip-rule="evenodd" /></g>')).commands).toHaveLength(1)
})

test('what cannot be read falls back: lengths, transforms, viewBox, XML', () => {
  expect(fallback(SVG('<rect width="50%" height="4" />')).reason).toBe('unsupported unit "%" in width')
  expect(fallback(SVG('<rect width="4" height="1em" />')).reason).toBe('unsupported unit "em" in height')
  expect(fallback(SVG('<rect width="four" height="4" />')).reason).toBe('invalid width "four"')
  expect(fallback(SVG('<rect width="1e999" height="4" />')).reason).toBe('invalid width "1e999"')
  expect(fallback(SVG('<path d="M0 0h1v1z" transform="scale(x)" />')).reason).toBe('invalid scale "x"')
  expect(fallback(SVG('<path d="M0 0h1v1z" transform="rotate(1 2)" />')).reason).toBe('invalid transform "rotate(1 2)"')
  expect(fallback(SVG('<path d="M0 0h1v1z" transform="matrix(1 2 3)" />')).reason).toBe('invalid transform "matrix(1 2 3)"')
  expect(fallback(SVG('<path d="M0 0h1v1z" transform="perspective(100)" />')).reason).toBe('unsupported transform "perspective" in "perspective(100)"')
  expect(fallback(SVG('<path d="M0 0h1v1z" transform="rotate(w)" />')).reason).toBe('unsupported angle "w"')
  expect(fallback(SVG('<path d="M0 0h1v1z" transform="translate(1 2" />')).reason).toBe('invalid transform "translate(1 2"')
  expect(fallback(SVG('<path d="M0 0h1v1z" opacity="x" />')).reason).toBe('invalid opacity "x"')
  expect(fallback(SVG('<path d="M0 0h1v1z" stroke-dasharray="1 -2" />')).reason).toBe('unsupported stroke-dasharray "1 -2"')
  expect(fallback(SVG(DOT, 'viewBox="0 0 0 24"')).reason).toBe('invalid viewBox "0 0 0 24"')
  expect(fallback(SVG(DOT, 'viewBox="0 0 24"')).reason).toBe('invalid viewBox "0 0 24"')
  expect(fallback(SVG(DOT, 'viewBox="0 0 24 x"')).reason).toBe('invalid viewBox "0 0 24 x"')
  expect(fallback(SVG(DOT, 'viewBox="0 0 24 24" preserveAspectRatio="center"')).reason).toBe('unsupported preserveAspectRatio "center"')
  expect(fallback(SVG(DOT, 'viewBox="0 0 24 24" preserveAspectRatio="xMidYMid cover"')).reason).toBe('unsupported preserveAspectRatio "xMidYMid cover"')
  expect(fallback(SVG(DOT, 'viewBox="0 0 24 24" preserveAspectRatio="defer xMidYMid meet extra"')).reason).toBe('unsupported preserveAspectRatio "defer xMidYMid meet extra"')
  expect(fallback(SVG(DOT, '')).reason).toBe('the <svg> has neither a viewBox nor a width and height')
  expect(fallback(SVG(DOT, 'width="100%" height="24"')).reason).toBe('unsupported unit "%" in width')
  expect(fallback(SVG('<polygon points="1 2 3" />')).reason).toBe('invalid points "1 2 3"')
  expect(fallback(SVG('<path d="M0 0 L1" />')).reason).toBe('invalid path data')
  expect(fallback(SVG('<path d="0 0" />')).reason).toBe('invalid path data')
  expect(fallback(SVG('<path d="M0 0z 1" />')).reason).toBe('invalid path data')
  expect(fallback(SVG('<path d="M0 0 x" />')).reason).toBe('invalid path data')
  expect(fallback(SVG('<path d="M0 0 a1 1 0 2 3 4" />')).reason).toBe('invalid path data')
  expect(fallback(SVG('<path d="M0 0 Q1 2" />')).reason).toBe('invalid path data')
  // A path an icon set may write: compact numbers and arc flags.
  expect(vector(SVG('<path d="M0 0h1-1.5.5.5v-1e1l1,2a1 1 0 0110 10A2 2 0 0 0 -10 -10z" />')).commands).toHaveLength(1)
  // Malformed XML.
  expect(fallback('<svg viewBox="0 0 24 24"><g><path d="M0 0h1v1z" /></svg>').reason).toBe('malformed XML: "</svg>" closes "<g>"')
  expect(fallback('<svg viewBox="0 0 24 24"><g><path d="M0 0h1v1z" />').reason).toBe('malformed XML: "<g>" is left unclosed')
  expect(fallback('<svg viewBox="0 0 24 24"><path d="M0 0h1v1z"').reason).toBe('malformed XML: a comment, declaration or tag is left unclosed')
  expect(fallback(`<svg viewBox="0 0 24 24"><!-- never closed ${DOT}`).reason).toBe('malformed XML: a comment, declaration or tag is left unclosed')
  expect(fallback('<svg viewBox="0 0 24 24"></path></svg>').reason).toBe('malformed XML: "</path>" closes "<svg>"')
  expect(fallback(`${SVG(DOT)}</svg>`).reason).toBe('malformed XML: unexpected "</svg>"')
  expect(fallback('<svg viewBox="0 0 24 24"><path =x /></svg>').reason).toBe('malformed XML: in "<path>"')
  expect(fallback('<g><path d="M0 0h1v1z" /></g>').reason).toBe('no <svg> root element')
  expect(fallback('').reason).toBe('no <svg> root element')
  expect(fallback('not an svg').reason).toBe('no <svg> root element')
})

test('an input that is no icon at all falls back too', () => {
  expect(resolveIcon(null as unknown as IconInput)).toMatchObject({ mode: 'image' })
  expect(resolveIcon(42 as unknown as IconInput)).toMatchObject({ mode: 'image' })
  expect(fallback({ left: 1 } as unknown as IconInput).reason).toContain('invalid icon')
  // A data: URI that is not SVG is shown by <Image> as it is.
  const png = 'data:image/png;base64,iVBORw0KGgo='
  expect(fallback(png)).toEqual({
    mode: 'image',
    svg: png,
    reason: 'not an SVG document: the data URI is not image/svg+xml or could not be decoded',
    warningKey: 'not an SVG document: the data URI is not image/svg+xml or could not be decoded#1fgj1jg',
    monochromeCurrentColor: false,
  })
})

test('a fallback says whether the SVG is currentColor alone, to tint it', () => {
  expect(fallback(SVG(DEFS + DOT)).monochromeCurrentColor).toBe(true)
  expect(fallback(SVG(`${DEFS}<path d="M0 0h1v1z" fill="none" stroke="currentColor" /><g color="inherit"><rect width="1" height="1" fill="transparent" /></g>`)).monochromeCurrentColor).toBe(true)
  expect(fallback(SVG(`${DEFS}<path d="M0 0h1v1z" style="fill: CURRENTCOLOR" />`)).monochromeCurrentColor).toBe(true)
  expect(fallback(SVG(`${DEFS}<path d="M0 0h1v1z" fill="currentColor" /><path d="M0 0h1v1z" fill="#f00" />`)).monochromeCurrentColor).toBe(false)
  expect(fallback(SVG(`${DEFS}<path d="M0 0h1v1z" fill="currentColor" color="red" />`)).monochromeCurrentColor).toBe(false)
  expect(fallback(SVG(`${DEFS}<path d="M0 0h1v1z" fill="url(#g)" stroke="currentColor" />`)).monochromeCurrentColor).toBe(false)
  expect(fallback(SVG(`${DEFS}<rect width="1" height="1" fill="black" />`)).monochromeCurrentColor).toBe(false)
  // A gradient's own color makes the icon more than `currentColor`.
  expect(fallback(SVG(GRADIENT + DOT)).monochromeCurrentColor).toBe(false)
  expect(fallback(SVG('<linearGradient id="g"><stop offset="0" stop-color="red" /></linearGradient><path d="M0 0h1v1z" fill="currentColor" />')).monochromeCurrentColor).toBe(false)
  expect(fallback(SVG(`${DEFS}<path d="M0 0h1v1z" style="stroke: currentColor; fill: none" /><rect width="1" height="1" style="color: #fff" fill="currentColor" />`)).monochromeCurrentColor).toBe(false)
  expect(fallback(SVG(GRADIENT + DOT)).svg).toBe(SVG(GRADIENT + DOT))
})

test('a fallback\'s warning key tells icons and reasons apart', () => {
  const first = fallback(SVG(`<linearGradient id="g" />${DOT}`))
  const same = fallback(SVG(`<linearGradient id="g" />${DOT}`))
  const otherIcon = fallback(SVG('<linearGradient id="g" /><rect width="1" height="1" />'))
  const otherReason = fallback(SVG(`<filter id="f" />${DOT}`))
  expect(same.warningKey).toBe(first.warningKey)
  expect(otherIcon.warningKey).not.toBe(first.warningKey)
  expect(otherReason.warningKey).not.toBe(first.warningKey)
  expect(first.warningKey).toContain(first.reason)
  // The key is stable from one run to the next.
  expect(first.warningKey).toBe('unsupported element <linearGradient>#1nrkonu')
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

// --- The component ------------------------------------------------------------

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

test('an SVG becomes the data: URI an image shows', () => {
  const uri = toSvgDataUri(SVG(DOT))
  expect(uri.startsWith('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22')).toBe(true)
  expect(decodeSvgDataUri(uri)).toBe(SVG(DOT))
})

// The app runs on an engine of its own: the warnings it emits are its own, as a user's app's would be.

test('the app draws icons by the Canvas and by Image', async () => {
  const app = await open('./App.tsx')
  expect(app.texts()).toContain('nsh-icon-lite playground')

  // The default size is 16pt, from the classes.
  expect(app.layout('id:icon-default')).toMatchObject({ width: 16, height: 16 })
  // An explicit size, and classes that override the default ones.
  expect(app.layout('id:icon-labeled')).toMatchObject({ width: 28, height: 28 })
  expect(app.layout('id:icon-primary')).toMatchObject({ width: 32, height: 32 })
  expect(app.layout('id:icon-size-6')).toMatchObject({ width: 24, height: 24 })
  expect(app.layout('id:icon-flag')).toMatchObject({ width: 40, height: 40 })

  // Plain shapes, Iconify objects, data: URIs and stroked icons: a canvas each.
  const tree = app.layoutTree()
  for (const id of [
    'icon-default',
    'icon-labeled',
    'icon-primary',
    'icon-size-6',
    'icon-house-thin',
    'icon-house-bold',
    'icon-flag',
    'icon-data-percent',
    'icon-data-base64',
  ]) {
    expect(findType(tree, id)).toBe('canvas')
  }
  // The gradient is beyond the Canvas: an image, in its box, without a crash.
  expect(findType(tree, 'icon-gradient')).toBe('image')
  expect(app.layout('id:icon-gradient')).toMatchObject({ width: 40, height: 40 })
  expect(app.shows('id:icon-gradient')).toBe(true)
})

test('a labeled icon is an image to screen readers, a decorative one is hidden', async () => {
  const app = await open('./App.tsx')
  expect(app.accessibility('id:icon-labeled')).toMatchObject({ role: 'image', label: 'Home' })
  // Without a label, the icon is hidden from assistive technologies.
  expect(app.accessibility('id:icon-default')).toBeNull()
  const images = JSON.stringify(app.accessibility())
  expect(images).toContain('"label":"Home"')
  expect(images).not.toContain('"label":""')
})

test('the fallback warnings can be switched off and on in the app', async () => {
  const app = await open('./App.tsx')
  expect(app.texts('id:toggle-warnings')).toEqual(['Fallback warnings: on'])
  await app.press('id:toggle-warnings')
  expect(app.texts('id:toggle-warnings')).toEqual(['Fallback warnings: off'])
  await app.press('id:toggle-warnings')
  expect(app.texts('id:toggle-warnings')).toEqual(['Fallback warnings: on'])
  await app.press('id:toggle-warnings')
  expect(app.texts('id:toggle-warnings')).toEqual(['Fallback warnings: off'])
})

test('an icon prop that changes moves the icon between the Canvas and Image', async () => {
  const app = await open('./App.tsx')
  expect(findType(app.layoutTree(), 'icon-switch')).toBe('canvas')
  await app.press('id:toggle-icon')
  expect(app.texts('id:toggle-icon')).toEqual(['Gradient'])
  expect(findType(app.layoutTree(), 'icon-switch')).toBe('image')
  expect(app.layout('id:icon-switch')).toMatchObject({ width: 32, height: 32 })
  await app.press('id:toggle-icon')
  expect(findType(app.layoutTree(), 'icon-switch')).toBe('canvas')
})
