/**
 * Every common icon of the corpus, mounted on white under `text-red-500`, with
 * a white and an ink swatch to read the picture by on a target that draws.
 */
import { Canvas, mount, View } from 'nsh'
import { Icon } from 'nsh-icon-lite'
import { corpusCommon } from './corpus-common'

function App() {
  return (
    <View class="flex-1 flex-row flex-wrap gap-2 p-4 bg-white">
      {corpusCommon.map(entry => (
        <Icon
          icon={entry.icon}
          testID={`icon-${entry.id.replace(/[:/]/g, '-')}`}
          class="w-8 h-8 text-red-500"
        />
      ))}
      <View testID="swatch-bg" class="w-8 h-8 bg-white" />
      <Canvas
        testID="swatch-ink"
        style={{ width: 32, height: 32 }}
        class="text-red-500"
        draw={(cx) => {
          cx.fillStyle = 'currentColor'
          cx.fillRect(0, 0, 32, 32)
        }}
      />
    </View>
  )
}

mount(App)
