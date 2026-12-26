/**
 * Every tricky icon, mounted: those the Canvas draws and those `<Image>`
 * shows, on white under `text-red-500`, with a swatch of the text color
 * beside them, so a target that draws can be read by its pixels.
 */
import type { TrickyEntry } from './corpus-tricky'
import { Canvas, mount, View } from 'nsh'
import { Icon } from 'nsh-icon-lite'
import { trickyCanvas, trickyFallback } from './corpus-tricky'
import { trickyRealCanvas, trickyRealFallback } from './corpus-tricky-real'

const entries: readonly TrickyEntry[] = [
  ...trickyCanvas,
  ...trickyFallback,
  ...trickyRealCanvas,
  ...trickyRealFallback,
]

function App() {
  return (
    <View class="flex-1 flex-row flex-wrap gap-2 p-4 bg-white">
      <View testID="swatch-bg" class="w-8 h-8 bg-white" />
      <Canvas
        testID="swatch-ink"
        class="text-red-500"
        style={{ width: 32, height: 32 }}
        draw={(cx) => {
          cx.fillStyle = 'currentColor'
          cx.fillRect(0, 0, 32, 32)
        }}
      />
      {entries.map(entry => (
        <Icon icon={entry.icon} testID={`tricky-${entry.id}`} class="w-8 h-8 text-red-500" />
      ))}
    </View>
  )
}

mount(App)
