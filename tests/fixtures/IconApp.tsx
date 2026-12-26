/**
 * Dedicated fixture for tests/icon.test.tsx: the mounted `<Icon>` component on
 * a white background, one row per prop path (default, size, class, style,
 * classList, strokeWidth, gradient fallback, labels) plus a runtime icon swap
 * and the fallback-warnings toggle.
 */
import type { JSX } from 'nsh'
import type { IconifyIcon } from 'nsh-icon-lite'
import { mount, Scroll, signal, Text, View } from 'nsh'
import { Icon, isFallbackWarningEnabled, resetFallbackWarnings, setFallbackWarning } from 'nsh-icon-lite'

/** An Iconify icon object, as `@iconify-icons/material-symbols/home` exports. */
const home: IconifyIcon = {
  body: '<path fill="currentColor" d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>',
  width: 24,
  height: 24,
}

/** A stroked icon of a set like Lucide, whose lines are 2 of 24. */
const house = `
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
  stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
  <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
</svg>`

/** A flag in the text color with a sun of its own: `currentColor` and a color together. */
const flag = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
  <path fill="currentColor" d="M5 3a1 1 0 0 1 1 1v2h12a1 1 0 0 1 .9 1.4l-2 4.6 2 4.6A1 1 0 0 1 18 18H6v3a1 1 0 1 1-2 0V4a1 1 0 0 1 1-1Z" />
  <circle cx="16" cy="11" r="3" fill="#f59e0b" />
</svg>`

/** The same icon as a `data:image/svg+xml` URI, percent-encoded and base64. */
const layersUri = 'data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2024%2024%22%3E%3Cpath%20fill=%22currentColor%22%20d=%22M12%202%202%207l10%205%2010-5-10-5zm0%209%202.5%201.25L12%2013.5l-2.5-1.25L12%2011zm0%202.5%207.5%203.75L12%2021l-7.5-3.75L12%2013.5z%22/%3E%3C/svg%3E'
const circleUri = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iMTAiIGZpbGw9IiMyMmM1NWUiIC8+PC9zdmc+'

/** A gradient is beyond the Canvas: this one is drawn by `<Image>`, with a warning. */
const gradient = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f43f5e" />
      <stop offset="1" stop-color="#3b82f6" />
    </linearGradient>
  </defs>
  <circle cx="12" cy="12" r="10" fill="url(#sky)" />
</svg>`

const warnings = signal(isFallbackWarningEnabled())

/** Swaps one `<Icon>`'s `icon` between a shape the Canvas draws and a gradient `<Image>` draws. */
const switched = signal(false)

/** Conditional classList source for the classList row. */
const wide = signal(true)

/** The button that turns the fallback warnings on and off. */
function WarningToggle() {
  return (
    <View
      testID="toggle-warnings"
      role="button"
      class="rounded-(--radius) bg-primary px-4 py-2 active:opacity-90"
      onPress={() => {
        const next = !warnings()
        warnings.set(next)
        setFallbackWarning(next)
        // On again: every icon is reported once more.
        if (next) {
          resetFallbackWarnings()
        }
      }}
    >
      <Text class="text-sm font-medium text-primary-foreground">
        {`Fallback warnings: ${warnings()
          ? 'on'
          : 'off'}`}
      </Text>
    </View>
  )
}

/** The button that swaps the icon of the row it is in. */
function IconSwitch() {
  return (
    <View
      testID="toggle-icon"
      role="button"
      class="rounded-(--radius) bg-muted px-3 py-1.5 active:opacity-90"
      onPress={() => switched.update(on => !on)}
    >
      <Text class="text-sm text-muted-foreground">
        {switched()
          ? 'Gradient'
          : 'Home'}
      </Text>
    </View>
  )
}

function Row(props: { label: string, testID: string, children?: JSX.Element }) {
  return (
    <View testID={props.testID} class="flex-row items-center gap-4">
      <Text class="w-56 text-sm text-muted-foreground">{props.label}</Text>
      <View class="flex-row items-center gap-3 text-foreground">
        {props.children}
      </View>
    </View>
  )
}

function App() {
  return (
    <Scroll class="flex-1 bg-white">
      <View class="gap-3 p-4">
        <Text class="text-2xl font-semibold text-foreground">nsh-icon-lite icon fixture</Text>
        <WarningToggle />
        <Row label="default, 16pt" testID="row-default">
          <Icon icon={home} testID="icon-default" />
          <Icon icon={home} testID="icon-decorative" />
        </Row>
        <Row label="size 28, labeled and unlabeled" testID="row-labeled">
          <Icon icon={home} size={28} testID="icon-size-28" />
          <Icon icon={home} size={28} label="Home" testID="icon-labeled" />
        </Row>
        <Row label='class="w-8 h-8 text-primary" and size-6' testID="row-class">
          <Icon icon={home} class="w-8 h-8 text-primary" testID="icon-primary" />
          <Icon icon={home} class="size-6 text-destructive" testID="icon-size-6" />
        </Row>
        <Row label="style width 40 height 24" testID="row-style">
          <Icon icon={home} style={{ width: 40, height: 24 }} testID="icon-style" />
        </Row>
        <Row label="size 20 and style width 48" testID="row-size-style">
          <Icon icon={home} size={20} style={{ width: 48 }} testID="icon-size-style" />
        </Row>
        <Row label="conditional classList" testID="row-classlist">
          <Icon
            icon={home}
            classList={{
              'w-9 h-9': wide(),
              'w-6 h-6': !wide(),
            }}
            testID="icon-classlist"
          />
        </Row>
        <Row label="Lucide SVG, strokeWidth 1.5 and 2.5" testID="row-stroke">
          <Icon icon={house} strokeWidth={1.5} testID="icon-house-thin" class="text-primary" />
          <Icon icon={house} strokeWidth={2.5} testID="icon-house-bold" class="text-muted-foreground" />
        </Row>
        <Row label="currentColor and a color" testID="row-mixed">
          <Icon icon={flag} class="w-10 h-10 text-blue-500" testID="icon-flag" />
        </Row>
        <Row label="data: URI, percent and base64" testID="row-data">
          <Icon icon={layersUri} class="w-8 h-8" testID="icon-data-percent" />
          <Icon icon={circleUri} class="w-8 h-8" testID="icon-data-base64" />
        </Row>
        <Row label="Gradient: drawn by Image" testID="row-gradient">
          <Icon icon={gradient} class="w-10 h-10" testID="icon-gradient" />
        </Row>
        <Row label="icon swapped at run time" testID="row-switch">
          <Icon
            icon={switched()
              ? gradient
              : home}
            class="w-8 h-8"
            testID="icon-switch"
          />
          <IconSwitch />
        </Row>
      </View>
    </Scroll>
  )
}

mount(App)
