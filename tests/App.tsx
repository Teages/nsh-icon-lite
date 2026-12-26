/**
 * The suite's app entry.
 *
 * `nsh test tests` and `nsh check tests` need an app around the test files (an
 * entry beside the manifest); no test opens this screen. The suites open their
 * own fixtures (`tests/fixtures/*.tsx`), each an app of its own, and the
 * playground (`../playground/App.tsx`).
 */

import type { IconifyIcon } from 'nsh-icon-lite'
import { mount, Text, View } from 'nsh'
import { Icon } from 'nsh-icon-lite'

/** An Iconify icon object, as `@iconify-icons/material-symbols/home` exports it. */
const home: IconifyIcon = {
  body: '<path fill="currentColor" d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>',
  width: 24,
  height: 24,
}

function App() {
  return (
    <View class="flex-1 flex-row items-center justify-center gap-2 bg-background">
      <Icon icon={home} />
      <Text class="text-sm text-foreground">nsh-icon-lite test harness</Text>
    </View>
  )
}

mount(App)
