/**
 * The real-world common icon corpus: every entry resolved to the Canvas with
 * its expected commands, every set and input form present, every icon mounted
 * as a 32pt Canvas, and on a target that draws, every icon painted in the text
 * color alone. A headless run draws nothing: the pixels are checked by
 * `nsh test tests/corpus-common.test.tsx --target macos`.
 */
import { resolveIcon } from 'nsh-icon-lite'
import { expect, open, test } from 'nsh/test'
import { corpusCommon } from './fixtures/corpus-common'
import { commands, expectColor, findType, picture, vector, WHITE } from './helpers'

const VIEWPORT = { width: 390, height: 420 }

const SET_PREFIXES = [
  'material-symbols',
  'lucide',
  'heroicons-outline',
  'heroicons-solid',
  'tabler',
  'ph',
  'ph-duotone',
  'ri',
  'simple-icons',
] as const

const FORM_SUFFIXES = ['-svg', '-data-percent', '-data-base64'] as const

/** The testID `CorpusApp` gives an entry's icon. */
function testIdOf(id: string): string {
  return `icon-${id.replace(/[:/]/g, '-')}`
}

test('every common icon resolves to the Canvas with its expected draws', () => {
  for (const entry of corpusCommon) {
    expect(resolveIcon(entry.icon).mode).toBe('canvas')
    const drawn = vector(entry.icon)
    expect(drawn.viewBox.width).toBeGreaterThan(0)
    expect(drawn.viewBox.height).toBeGreaterThan(0)
    const { shapes, viewBox, ...style } = entry.draws
    expect(drawn.viewBox).toEqual(viewBox)
    expect(drawn.commands.length).toBe(shapes)
    expect(drawn.commands.length).toBeGreaterThan(0)
    expect(Object.keys(style).length).toBeGreaterThan(0)
    for (const command of drawn.commands) {
      expect(command).toMatchObject(style)
    }
  }
})

test('an svg or data-URI icon draws the same commands as its Iconify-object twin', () => {
  const byId = new Map(corpusCommon.map(entry => [entry.id, entry]))
  let twins = 0
  for (const entry of corpusCommon) {
    if (entry.form === 'iconify') {
      continue
    }
    const suffix = FORM_SUFFIXES.find(form => entry.id.endsWith(form))
    if (suffix === undefined) {
      continue
    }
    const twin = byId.get(entry.id.slice(0, -suffix.length))
    if (twin === undefined || twin.form !== 'iconify') {
      continue
    }
    expect(vector(entry.icon).commands).toEqual(vector(twin.icon).commands)
    expect(commands(entry.icon)).toEqual(commands(twin.icon))
    twins++
  }
  expect(twins).toBe(4)
})

test('the common corpus covers every listed set, count and input form', () => {
  expect(corpusCommon.length).toBeGreaterThanOrEqual(30)
  const ids = corpusCommon.map(entry => entry.id)
  expect(new Set(ids).size).toBe(ids.length)
  for (const prefix of SET_PREFIXES) {
    const entries = corpusCommon.filter(entry => entry.id.startsWith(`${prefix}:`))
    expect(entries.length).toBeGreaterThanOrEqual(3)
    expect(entries.some(entry => entry.form === 'iconify')).toBe(true)
  }
  expect(new Set(corpusCommon.map(entry => entry.set)).size).toBe(SET_PREFIXES.length)
  const forms = new Set(corpusCommon.map(entry => entry.form))
  expect(forms.has('iconify')).toBe(true)
  expect(forms.has('svg')).toBe(true)
  expect(forms.has('data-percent')).toBe(true)
  expect(forms.has('data-base64')).toBe(true)
  expect(corpusCommon.filter(entry => entry.form === 'svg').length).toBeGreaterThanOrEqual(8)
  expect(corpusCommon.filter(entry => entry.form === 'data-percent' || entry.form === 'data-base64').length).toBeGreaterThanOrEqual(6)
})

test('every common icon mounts as a 32pt Canvas on screen', async () => {
  const app = await open('./fixtures/CorpusApp.tsx', VIEWPORT)
  const tree = app.layoutTree()
  const problems: string[] = []
  for (const entry of corpusCommon) {
    const testID = testIdOf(entry.id)
    const type = findType(tree, testID)
    if (type !== 'canvas') {
      problems.push(`${entry.id}: ${type ?? 'missing'} in the layout tree`)
    }
    const layout = app.layout(`id:${testID}`)
    if (layout === null || layout.width !== 32 || layout.height !== 32) {
      problems.push(`${entry.id}: laid out as ${JSON.stringify(layout)}`)
    }
  }
  expect(problems).toEqual([])
})

test('on a target that draws, every common icon paints currentColor alone', async () => {
  const app = await open('./fixtures/CorpusApp.tsx', VIEWPORT)
  await app.wait(150)
  const shot = await picture(app, { x: 0, y: 0, width: 390, height: 420 })
  // A headless run draws nothing: the pixels are checked by `nsh test tests/corpus-common.test.tsx --target macos`.
  if (shot === null) {
    return
  }
  const bg = app.layout('id:swatch-bg')
  const inkBox = app.layout('id:swatch-ink')
  expect(bg).not.toBeNull()
  expect(inkBox).not.toBeNull()
  expectColor(shot.colorOf(bg!), WHITE, 2)
  const inkColor = shot.colorOf(inkBox!)
  expect(inkColor).not.toBeNull()
  expect(inkColor).not.toEqual(WHITE)
  const problems: string[] = []
  for (const entry of corpusCommon) {
    const box = app.layout(`id:${testIdOf(entry.id)}`)
    if (box === null) {
      problems.push(`${entry.id}: not on screen`)
      continue
    }
    const { painted, other } = shot.ink(box, WHITE, inkColor!)
    if (painted === 0 || other !== 0) {
      problems.push(`${entry.id}: painted ${painted}, other ${other}`)
    }
  }
  expect(problems).toEqual([])
})
