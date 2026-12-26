/**
 * Tricky icons at 48pt, two pixels to a unit of a 24×24 box, with a swatch of
 * every color they may show beside them: for reading exact points of a
 * target that draws (`nsh test --target macos`).
 */
import type { CanvasRenderingContext2D } from 'nsh'
import { Canvas, mount, View } from 'nsh'
import { Icon } from 'nsh-icon-lite'
import {
  BELL_WITH_BADGE,
  CLIP_PATH_MONO,
  DASHED_LINE,
  DUOTONE_OPACITY,
  EVENODD_HOLE,
  FLIPPED_GROUP,
  FULL_DOCUMENT,
  GRADIENT_LOGO,
  GROUP_COLOR,
  HEX_AND_RGB,
  HSL_AND_NAMED,
  MASK_COLORS,
  MASK_MONO,
  NEGATIVE_VIEWBOX,
  NESTED_OPACITY,
  NESTED_TRANSFORMS,
  NONZERO_NO_HOLE,
  OFF_ORIGIN_VIEWBOX,
  RECT_CLAMPED,
  RECT_RX_ZERO,
  ROOT_COLOR,
  STYLE_OVERRIDES,
  TURN_UNITS,
  WIDE_MAX_MEET,
  WIDE_MEET,
  WIDE_NONE,
  WIDE_SLICE,
} from './corpus-tricky'

/** A 32pt square of `color`, as the Canvas paints it. */
function Swatch(props: { testID: string, color: string, class?: string }) {
  return (
    <Canvas
      testID={props.testID}
      class={props.class ?? ''}
      style={{ width: 32, height: 32 }}
      draw={(cx: CanvasRenderingContext2D) => {
        cx.fillStyle = props.color
        cx.fillRect(0, 0, 32, 32)
      }}
    />
  )
}

/** A tricky icon at 48pt, in the text color unless `class` says another. */
function Big(props: { testID: string, icon: string, class?: string }) {
  return <Icon icon={props.icon} testID={`px-${props.testID}`} class={`w-12 h-12 ${props.class ?? 'text-red-500'}`} />
}

function App() {
  return (
    <View class="flex-1 flex-row flex-wrap gap-2 p-4 bg-white">
      <View testID="swatch-bg" class="w-8 h-8 bg-white" />
      <Swatch testID="swatch-ink" color="currentColor" class="text-red-500" />
      <Swatch testID="swatch-blue-ink" color="currentColor" class="text-blue-500" />
      <Swatch testID="swatch-blue" color="#0000ff" />
      <Swatch testID="swatch-blue-500" color="#3b82f6" />
      <Swatch testID="swatch-green" color="rgb(0, 128, 0)" />
      <Swatch testID="swatch-group-green" color="#008000" />
      <Swatch testID="swatch-red" color="#ff0000" />
      <Swatch testID="swatch-badge" color="#f59e0b" />
      <Swatch testID="swatch-mask-red" color="#ef4444" />
      <Swatch testID="swatch-translucent-red" color="#ff000080" />
      <Swatch testID="swatch-dark-green" color="hsl(120, 100%, 25%)" />
      <Swatch testID="swatch-gold" color="gold" />
      <Swatch testID="swatch-half-black" color="rgba(0, 0, 0, 0.5)" />
      <Swatch testID="swatch-tomato" color="tomato" />

      <Big testID="evenodd" icon={EVENODD_HOLE} />
      <Big testID="nonzero" icon={NONZERO_NO_HOLE} />
      <Big testID="wide-meet" icon={WIDE_MEET} />
      <Big testID="wide-slice" icon={WIDE_SLICE} />
      <Big testID="wide-max-meet" icon={WIDE_MAX_MEET} />
      <Big testID="wide-none" icon={WIDE_NONE} />
      <Big testID="dash" icon={DASHED_LINE} />
      <Big testID="style" icon={STYLE_OVERRIDES} />
      <Big testID="colors" icon={HEX_AND_RGB} />
      <Big testID="named" icon={HSL_AND_NAMED} />
      <Big testID="root-color" icon={ROOT_COLOR} />
      <Big testID="group-color" icon={GROUP_COLOR} />
      <Big testID="bell" icon={BELL_WITH_BADGE} class="text-blue-500" />
      <Big testID="flip" icon={FLIPPED_GROUP} />
      <Big testID="nested" icon={NESTED_TRANSFORMS} />
      <Big testID="document" icon={FULL_DOCUMENT} />
      <Big testID="mask-mono" icon={MASK_MONO} />
      <Big testID="clip-mono" icon={CLIP_PATH_MONO} />
      <Big testID="gradient" icon={GRADIENT_LOGO} />
      <Big testID="mask-colors" icon={MASK_COLORS} />
      <Big testID="opacity" icon={NESTED_OPACITY} />
      <Big testID="duotone" icon={DUOTONE_OPACITY} />
      <Big testID="turn-units" icon={TURN_UNITS} />
      <Big testID="negative-box" icon={NEGATIVE_VIEWBOX} />
      <Big testID="off-origin-box" icon={OFF_ORIGIN_VIEWBOX} />
      <Big testID="rect-rx-zero" icon={RECT_RX_ZERO} />
      <Big testID="rect-clamped" icon={RECT_CLAMPED} />
    </View>
  )
}

mount(App)
