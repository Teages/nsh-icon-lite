/**
 * Smoke test of the playground (`playground/App.tsx`), the dev app: keeps the
 * playground exercised now that its own App.test.tsx is gone. The component
 * itself is tested in tests/icon.test.tsx through its dedicated fixture.
 */
import { expect, open, test } from 'nsh/test'
import { findType } from './helpers'

test('the app draws icons by the Canvas and by Image', async () => {
  const app = await open('../playground/App.tsx')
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
  const app = await open('../playground/App.tsx')
  expect(app.accessibility('id:icon-labeled')).toMatchObject({ role: 'image', label: 'Home' })
  // Without a label, the icon is hidden from assistive technologies.
  expect(app.accessibility('id:icon-default')).toBeNull()
  const images = JSON.stringify(app.accessibility())
  expect(images).toContain('"label":"Home"')
  expect(images).not.toContain('"label":""')
})

test('the fallback warnings can be switched off and on in the app', async () => {
  const app = await open('../playground/App.tsx')
  expect(app.texts('id:toggle-warnings')).toEqual(['Fallback warnings: on'])
  await app.press('id:toggle-warnings')
  expect(app.texts('id:toggle-warnings')).toEqual(['Fallback warnings: off'])
  await app.press('id:toggle-warnings')
  expect(app.texts('id:toggle-warnings')).toEqual(['Fallback warnings: on'])
  await app.press('id:toggle-warnings')
  expect(app.texts('id:toggle-warnings')).toEqual(['Fallback warnings: off'])
})

test('an icon prop that changes moves the icon between the Canvas and Image', async () => {
  const app = await open('../playground/App.tsx')
  expect(findType(app.layoutTree(), 'icon-switch')).toBe('canvas')
  await app.press('id:toggle-icon')
  expect(app.texts('id:toggle-icon')).toEqual(['Gradient'])
  expect(findType(app.layoutTree(), 'icon-switch')).toBe('image')
  expect(app.layout('id:icon-switch')).toMatchObject({ width: 32, height: 32 })
  await app.press('id:toggle-icon')
  expect(findType(app.layoutTree(), 'icon-switch')).toBe('canvas')
})
