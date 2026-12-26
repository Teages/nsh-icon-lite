/**
 * Real-world gnarly icons from upstream sets: the structural facts of every
 * Canvas entry (its box, command count, shape kinds and paints), and the reason
 * and tint of every fallback entry, read off the bodies they came with.
 */
import type { FillRule, ViewBox } from 'nsh-icon-lite'
import type { TrickyEntry } from './fixtures/corpus-tricky'
import { resolveIcon } from 'nsh-icon-lite'
import { expect, test } from 'nsh/test'
import { trickyRealCanvas, trickyRealFallback } from './fixtures/corpus-tricky-real'
import { commands, expectMatrix, fallback, vector } from './helpers'

/** The entry with `id` in either real corpus. */
function entryOf(id: string): TrickyEntry {
  const entry = [
    ...trickyRealCanvas,
    ...trickyRealFallback,
  ].find(candidate => candidate.id === id)
  if (entry === undefined) {
    throw new Error(`the real corpora have no entry ${id}`)
  }
  return entry
}

/** The body of an Iconify icon entry. */
function bodyOf(id: string): string {
  const icon = entryOf(id).icon
  if (typeof icon === 'string') {
    throw new TypeError(`${id} is raw markup, not an Iconify icon object`)
  }
  return icon.body
}

/** What every Canvas entry's commands say, read off its upstream body. */
interface CanvasFact {
  id: string
  viewBox: ViewBox
  commands: number
  kinds: readonly string[]
  fills: readonly (string | null)[]
  strokes: readonly (string | null)[]
  fillRules: readonly FillRule[]
  opacities: readonly number[]
}

const CANVAS_FACTS: readonly CanvasFact[] = [
  {
    id: 'material-symbols-settings',
    viewBox: { x: 0, y: 0, width: 24, height: 24 },
    commands: 1,
    kinds: ['path'],
    fills: ['currentColor'],
    strokes: [null],
    fillRules: ['nonzero'],
    opacities: [1],
  },
  {
    id: 'material-symbols-verified',
    viewBox: { x: 0, y: 0, width: 24, height: 24 },
    commands: 1,
    kinds: ['path'],
    fills: ['currentColor'],
    strokes: [null],
    fillRules: ['nonzero'],
    opacities: [1],
  },
  {
    id: 'material-symbols-settings-rounded-raw',
    viewBox: {
      x: 0,
      y: -960,
      width: 960,
      height: 960,
    },
    commands: 1,
    kinds: ['path'],
    fills: ['#000000'],
    strokes: [null],
    fillRules: ['nonzero'],
    opacities: [1],
  },
  {
    id: 'ph-heart-duotone',
    viewBox: { x: 0, y: 0, width: 256, height: 256 },
    commands: 2,
    kinds: ['path', 'path'],
    fills: ['currentColor', 'currentColor'],
    strokes: [null, null],
    fillRules: ['nonzero', 'nonzero'],
    opacities: [0.2, 1],
  },
  {
    id: 'simple-icons-github',
    viewBox: { x: 0, y: 0, width: 24, height: 24 },
    commands: 1,
    kinds: ['path'],
    fills: ['currentColor'],
    strokes: [null],
    fillRules: ['nonzero'],
    opacities: [1],
  },
  {
    id: 'tabler-accessible',
    viewBox: { x: 0, y: 0, width: 24, height: 24 },
    commands: 3,
    kinds: ['path', 'path', 'path'],
    fills: [null, null, 'currentColor'],
    strokes: ['currentColor', 'currentColor', 'currentColor'],
    fillRules: ['nonzero', 'nonzero', 'nonzero'],
    opacities: [1, 1, 1],
  },
  {
    id: 'carbon-home',
    viewBox: { x: 0, y: 0, width: 32, height: 32 },
    commands: 1,
    kinds: ['path'],
    fills: ['currentColor'],
    strokes: [null],
    fillRules: ['nonzero'],
    opacities: [1],
  },
  {
    id: 'bi-circle',
    viewBox: { x: 0, y: 0, width: 16, height: 16 },
    commands: 1,
    kinds: ['path'],
    fills: ['currentColor'],
    strokes: [null],
    fillRules: ['nonzero'],
    opacities: [1],
  },
  {
    id: 'bi-github',
    viewBox: { x: 0, y: 0, width: 16, height: 16 },
    commands: 1,
    kinds: ['path'],
    fills: ['currentColor'],
    strokes: [null],
    fillRules: ['nonzero'],
    opacities: [1],
  },
  {
    id: 'bi-activity',
    viewBox: { x: 0, y: 0, width: 16, height: 16 },
    commands: 1,
    kinds: ['path'],
    fills: ['currentColor'],
    strokes: [null],
    fillRules: ['evenodd'],
    opacities: [1],
  },
  {
    id: 'ri-24-hours-line',
    viewBox: { x: 0, y: 0, width: 24, height: 24 },
    commands: 1,
    kinds: ['path'],
    fills: ['currentColor'],
    strokes: [null],
    fillRules: ['nonzero'],
    opacities: [1],
  },
  {
    id: 'heroicons-heart-solid',
    viewBox: { x: 0, y: 0, width: 24, height: 24 },
    commands: 1,
    kinds: ['path'],
    fills: ['currentColor'],
    strokes: [null],
    fillRules: ['nonzero'],
    opacities: [1],
  },
  {
    id: 'twemoji-dango',
    viewBox: { x: 0, y: 0, width: 36, height: 36 },
    commands: 5,
    kinds: [
      'path',
      'path',
      'circle',
      'path',
      'path',
    ],
    fills: [
      '#d99e82',
      '#fcb1e3',
      '#ffd983',
      '#a6d388',
      '#d99e82',
    ],
    strokes: [null, null, null, null, null],
    fillRules: [
      'nonzero',
      'nonzero',
      'nonzero',
      'nonzero',
      'nonzero',
    ],
    opacities: [1, 1, 1, 1, 1],
  },
  {
    id: 'twemoji-alembic',
    viewBox: { x: 0, y: 0, width: 36, height: 36 },
    commands: 9,
    kinds: [
      'path',
      'circle',
      'path',
      'path',
      'path',
      'path',
      'path',
      'ellipse',
      'ellipse',
    ],
    fills: [
      '#67757f',
      '#e1e8ed',
      '#50a5e6',
      '#67757f',
      '#67757f',
      '#e1e8ed',
      '#9aaab4',
      '#3b94d9',
      '#aab8c2',
    ],
    strokes: [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
    ],
    fillRules: [
      'nonzero',
      'nonzero',
      'nonzero',
      'nonzero',
      'nonzero',
      'nonzero',
      'nonzero',
      'nonzero',
      'nonzero',
    ],
    opacities: [1, 1, 1, 1, 1, 1, 1, 1, 1],
  },
  {
    id: 'twemoji-leftwards-pushing-hand-medium-dark-skin-tone',
    viewBox: { x: 0, y: 0, width: 36, height: 36 },
    commands: 3,
    kinds: ['path', 'path', 'path'],
    fills: ['#90603e', '#af7e57', '#90603e'],
    strokes: [null, null, null],
    fillRules: ['nonzero', 'nonzero', 'nonzero'],
    opacities: [1, 1, 1],
  },
  {
    id: 'emojione-persevering-face',
    viewBox: { x: 0, y: 0, width: 64, height: 64 },
    commands: 4,
    kinds: ['circle', 'ellipse', 'ellipse', 'path'],
    fills: [
      '#ffdd67',
      '#ff717f',
      '#ff717f',
      '#664e27',
    ],
    strokes: [null, null, null, null],
    fillRules: [
      'nonzero',
      'nonzero',
      'nonzero',
      'nonzero',
    ],
    opacities: [1, 0.8, 0.8, 1],
  },
  {
    id: 'noto-blue-circle',
    viewBox: { x: 0, y: 0, width: 128, height: 128 },
    commands: 3,
    kinds: ['circle', 'circle', 'path'],
    fills: ['#0d47a1', '#1976d2', '#fff'],
    strokes: [null, null, null],
    fillRules: ['nonzero', 'nonzero', 'nonzero'],
    opacities: [1, 1, 0.3],
  },
  {
    id: 'noto-egg',
    viewBox: { x: 0, y: 0, width: 128, height: 128 },
    commands: 9,
    kinds: [
      'path',
      'path',
      'ellipse',
      'ellipse',
      'circle',
      'ellipse',
      'ellipse',
      'ellipse',
      'ellipse',
    ],
    fills: [
      '#f2a05b',
      '#fecc88',
      '#d47858',
      '#d47858',
      '#d47858',
      '#d47858',
      '#d47858',
      '#d47858',
      '#d47858',
    ],
    strokes: [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
    ],
    fillRules: [
      'nonzero',
      'nonzero',
      'nonzero',
      'nonzero',
      'nonzero',
      'nonzero',
      'nonzero',
      'nonzero',
      'nonzero',
    ],
    opacities: [1, 1, 1, 1, 1, 1, 1, 1, 1],
  },
  {
    id: 'fluent-emoji-tongue',
    viewBox: { x: 0, y: 0, width: 32, height: 32 },
    commands: 2,
    kinds: ['path', 'path'],
    fills: ['#89029C', '#F92F60'],
    strokes: [null, null],
    fillRules: ['nonzero', 'nonzero'],
    opacities: [1, 1],
  },
  {
    id: 'material-icon-theme-json',
    viewBox: {
      x: 0,
      y: -960,
      width: 960,
      height: 960,
    },
    commands: 1,
    kinds: ['path'],
    fills: ['#f9a825'],
    strokes: [null],
    fillRules: ['nonzero'],
    opacities: [1],
  },
  {
    id: 'material-icon-theme-lean',
    viewBox: {
      x: -2,
      y: -2,
      width: 4.5,
      height: 4.5,
    },
    commands: 1,
    kinds: ['path'],
    fills: ['#448aff'],
    strokes: [null],
    fillRules: ['nonzero'],
    opacities: [1],
  },
  {
    id: 'material-icon-theme-capacitor',
    viewBox: { x: 0, y: 0, width: 24, height: 24 },
    commands: 1,
    kinds: ['path'],
    fills: ['#4fc3f7'],
    strokes: [null],
    fillRules: ['nonzero'],
    opacities: [1],
  },
]

/** What every fallback entry reports, with the snippet that sends it there. */
interface FallbackFact {
  id: string
  reason: string
  monochrome: boolean
}

const FALLBACK_FACTS: readonly FallbackFact[] = [
  // <use xlink:href="#ssvg-id-balda"/> inside <clipPath>; the canonical root declares xmlns:xlink.
  { id: 'noto-bald', reason: 'unsupported element <defs>', monochrome: false },
  // <use xlink:href="#ssvg-id-deploya"/> inside <defs>; the canonical root declares xmlns:xlink.
  { id: 'logos-deploy', reason: 'unsupported element <defs>', monochrome: false },
  // <linearGradient id="SVGRvl1FbcT" ...><stop offset="0" stop-color="#faae42"/>
  { id: 'logos-swift', reason: 'unsupported element <linearGradient>', monochrome: false },
  // <mask id="SVGaqCXichY" ...> and <g mask="url(#SVGaqCXichY)">
  { id: 'vscode-icons-file-type-dbt', reason: 'unsupported element <mask>', monochrome: false },
  // <g filter="url(#iMNztcJ)"> around a gradient-filled path
  { id: 'fluent-emoji-admission-tickets', reason: 'unsupported attribute "filter" on <g>', monochrome: false },
  // <g clip-path="url(#svgIDa)"> over a whole-box clipPath; painted path fill="currentColor".
  { id: 'heroicons-solid-arrow-left-circle', reason: 'unsupported attribute "clip-path" on <g>', monochrome: true },
  // <g stroke="#c0ca33" ... paint-order="stroke">: inherited, and met at the first path that strokes.
  { id: 'vscode-icons-file-type-hunspell', reason: 'unsupported paint-order "stroke" on <path>', monochrome: false },
  // <use href="#SVGsACfOejb"/>, <use href="#SVGsN8niexy"/> and two more.
  { id: 'emojione-grinning-face-with-smiling-eyes', reason: 'unsupported element <use>', monochrome: false },
  // <symbol id="ssvg-id-crazy-facef" viewBox="-64.5 -64.5 129 129">
  { id: 'noto-crazy-face', reason: 'unsupported element <symbol>', monochrome: false },
  // <defs><path id="SVGgW8VvcSW" .../></defs><use href="#SVGgW8VvcSW"/>
  { id: 'twemoji-black-flag', reason: 'unsupported element <defs>', monochrome: false },
  // <animateTransform attributeName="transform" type="rotate" ...> on a currentColor path.
  { id: 'svg-spinners-180-ring', reason: 'unsupported element <animateTransform>', monochrome: true },
  // <pattern id="SVGDrRrkGbH" width="1.13" height="1.14" ...> inside <defs>
  { id: 'vscode-icons-file-type-slim', reason: 'unsupported element <defs>', monochrome: false },
]

test('every real Canvas entry resolves with the structure its upstream body writes', () => {
  expect(CANVAS_FACTS.map(fact => fact.id)).toEqual(trickyRealCanvas.map(entry => entry.id))
  for (const fact of CANVAS_FACTS) {
    const icon = entryOf(fact.id).icon
    expect(vector(icon).viewBox).toEqual(fact.viewBox)
    const list = commands(icon)
    expect(list).toHaveLength(fact.commands)
    expect(list.map(command => command.shape.kind)).toEqual(fact.kinds)
    expect(list.map(command => command.fill)).toEqual(fact.fills)
    expect(list.map(command => command.stroke)).toEqual(fact.strokes)
    expect(list.map(command => command.fillRule)).toEqual(fact.fillRules)
    expect(list.map(command => command.opacity)).toEqual(fact.opacities)
  }
})

test('the raw Material Symbols file keeps its negative-origin viewBox and default black fill', () => {
  const entry = entryOf('material-symbols-settings-rounded-raw')
  expect(typeof entry.icon).toBe('string')
  if (typeof entry.icon !== 'string') {
    return
  }
  expect(entry.icon).toContain('viewBox="0 -960 960 960"')
  expect(entry.icon).not.toContain('fill=')
  const result = resolveIcon(entry.icon)
  expect(result.mode).toBe('canvas')
  if (result.mode !== 'canvas') {
    return
  }
  expect(result.vector.viewBox).toEqual({
    x: 0,
    y: -960,
    width: 960,
    height: 960,
  })
  expect(result.vector.commands).toHaveLength(1)
  expect(result.vector.commands[0]).toMatchObject({
    fill: '#000000',
    fillRule: 'nonzero',
    stroke: null,
    opacity: 1,
  })
})

test('the Phosphor duotone keeps its opacity 0.2 under-layer', () => {
  const list = commands(entryOf('ph-heart-duotone').icon)
  expect(list).toHaveLength(2)
  expect(list[0]).toMatchObject({
    fill: 'currentColor',
    fillOpacity: 1,
    opacity: 0.2,
    fillRule: 'nonzero',
  })
  expect(list[1]).toMatchObject({ fill: 'currentColor', opacity: 1, fillRule: 'nonzero' })
})

test('the real outline, brand and emoji entries keep their notable paints and shapes', () => {
  const tabler = commands(entryOf('tabler-accessible').icon)
  expect(tabler[0]).toMatchObject({
    fill: null,
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  })
  expect(tabler[2]).toMatchObject({ fill: 'currentColor', stroke: 'currentColor', strokeWidth: 2 })

  expect(commands(entryOf('bi-activity').icon)[0]).toMatchObject({ fill: 'currentColor', fillRule: 'evenodd' })
  expect(commands(entryOf('bi-circle').icon)[0]).toMatchObject({ fill: 'currentColor', fillRule: 'nonzero' })
  expect(commands(entryOf('bi-github').icon)[0]).toMatchObject({ fill: 'currentColor', fillRule: 'nonzero' })
  expect(commands(entryOf('simple-icons-github').icon)[0]).toMatchObject({ fill: 'currentColor', stroke: null })

  const dango = commands(entryOf('twemoji-dango').icon)
  expect(dango[2]).toMatchObject({
    shape: {
      kind: 'circle',
      cx: 15.869,
      cy: 15.994,
      r: 6.752,
    },
  })
  expectMatrix(dango[2].transform, [
    0.229811937865338,
    -0.9732350554797017,
    0.9732350554797017,
    0.229811937865338,
    -3.343036931265262,
    27.763628196244646,
  ])

  const alembic = commands(entryOf('twemoji-alembic').icon)
  expect(alembic[7]).toMatchObject({
    shape: {
      kind: 'ellipse',
      cx: 15.41,
      cy: 16.139,
      rx: 11.818,
      ry: 1.629,
    },
  })
  expect(alembic[8].transform).toBeDefined()

  const persevering = commands(entryOf('emojione-persevering-face').icon)
  expect(persevering[1]).toMatchObject({ fill: '#ff717f', opacity: 0.8 })
  expect(persevering[1].transform).toBeDefined()
  expect(persevering[2]).toMatchObject({ fill: '#ff717f', opacity: 0.8 })

  const blueCircle = commands(entryOf('noto-blue-circle').icon)
  expect(blueCircle[0]).toMatchObject({
    shape: {
      kind: 'circle',
      cx: 63.93,
      cy: 64,
      r: 60,
    },
  })
  expect(blueCircle[2]).toMatchObject({ fill: '#fff', opacity: 0.3 })

  const egg = commands(entryOf('noto-egg').icon)
  expect(egg[3]).toMatchObject({
    shape: {
      kind: 'ellipse',
      cx: 91.66,
      cy: 94.05,
      rx: 2.19,
      ry: 2.18,
    },
  })
  expect(egg[3].transform).toBeDefined()

  const tongue = commands(entryOf('fluent-emoji-tongue').icon)
  expect(tongue.map(command => command.fill)).toEqual(['#89029C', '#F92F60'])
})

test('the off-origin Material Icon Theme entries keep their left and top', () => {
  const json = entryOf('material-icon-theme-json').icon
  if (typeof json === 'string') {
    throw new TypeError('json is an Iconify icon object')
  }
  expect(json.left).toBeUndefined()
  expect(json).toMatchObject({
    top: -960,
    width: 960,
    height: 960,
  })
  expect(commands(json)[0]).toMatchObject({ fill: '#f9a825', fillRule: 'nonzero' })

  const lean = entryOf('material-icon-theme-lean').icon
  if (typeof lean === 'string') {
    throw new TypeError('lean is an Iconify icon object')
  }
  expect(lean).toMatchObject({
    left: -2,
    top: -2,
    width: 4.5,
    height: 4.5,
  })
  expect(vector(lean).viewBox).toEqual({
    x: -2,
    y: -2,
    width: 4.5,
    height: 4.5,
  })
})

test('the twemoji icon with a redundant xmlns on an inner path draws on the Canvas', () => {
  const body = bodyOf('twemoji-leftwards-pushing-hand-medium-dark-skin-tone')
  expect(body).toContain('<path xmlns="http://www.w3.org/2000/svg" fill="#90603e"')
  expect(commands(entryOf('twemoji-leftwards-pushing-hand-medium-dark-skin-tone').icon)).toHaveLength(3)
})

test('every real fallback entry reports its exact reason and tint', () => {
  expect(FALLBACK_FACTS.map(fact => fact.id)).toEqual(trickyRealFallback.map(entry => entry.id))
  for (const fact of FALLBACK_FACTS) {
    const result = fallback(entryOf(fact.id).icon)
    expect(result).toMatchObject({
      mode: 'image',
      reason: fact.reason,
      monochromeCurrentColor: fact.monochrome,
    })
  }
})

test('a paint-order matters only where a shape strokes', () => {
  // Material Icon Theme capacitor names `fill markers stroke` on a path that strokes nothing: there is nothing to order.
  expect(resolveIcon(entryOf('material-icon-theme-capacitor').icon).mode).toBe('canvas')
  // VS Code Icons hunspell names `stroke` on a group that strokes: the stroke would go under the fill, beyond the Canvas.
  expect(fallback(entryOf('vscode-icons-file-type-hunspell').icon).reason).toBe('unsupported paint-order "stroke" on <path>')
})

test('xlink references get the namespace declared on the canonical root', () => {
  for (const [id, viewBox] of [
    ['noto-bald', '0 0 128 128'],
    ['logos-deploy', '0 0 512 152'],
  ] as const) {
    const body = bodyOf(id)
    expect(body).toContain('xlink:href')
    expect(body).not.toContain('xmlns:xlink')
    const result = fallback(entryOf(id).icon)
    expect(result.svg.startsWith(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}"`)).toBe(true)
    expect(result.svg).toContain(' xmlns:xlink="http://www.w3.org/1999/xlink"')
  }
})

test('the real pattern fallback keeps its pattern in the canonical SVG', () => {
  const result = fallback(entryOf('vscode-icons-file-type-slim').icon)
  expect(result.svg).toContain('<pattern id="SVGDrRrkGbH"')
})
