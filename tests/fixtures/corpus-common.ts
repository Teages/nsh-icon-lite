/**
 * Real-world icon corpus, sampled verbatim from pinned upstream releases.
 *
 * Iconify sets (`icons.json` bodies and set-root box metadata, unchanged):
 * - Material Symbols 1.2.103 (Apache-2.0): https://unpkg.com/@iconify-json/material-symbols@1.2.103/icons.json
 * - Lucide 1.2.169 (ISC): https://unpkg.com/@iconify-json/lucide@1.2.169/icons.json
 * - Heroicons Outline 1.2.1 (MIT): https://unpkg.com/@iconify-json/heroicons-outline@1.2.1/icons.json
 * - Heroicons Solid 1.2.1 (MIT): https://unpkg.com/@iconify-json/heroicons-solid@1.2.1/icons.json
 * - Tabler 1.2.54 (MIT): https://unpkg.com/@iconify-json/tabler@1.2.54/icons.json
 * - Phosphor Regular and Duotone 1.2.2 (MIT): https://unpkg.com/@iconify-json/ph@1.2.2/icons.json
 *   (the `ph` set carries regular bodies under `<name>` and duotone under `<name>-duotone`; @iconify-json/ph-duotone is not published)
 * - Remix Icon 1.2.10 (Apache-2.0): https://unpkg.com/@iconify-json/ri@1.2.10/icons.json
 * - Simple Icons 1.2.107 (CC0-1.0): https://unpkg.com/@iconify-json/simple-icons@1.2.107/icons.json
 *
 * Raw upstream <svg> files (verbatim, pinned to a tag and commit on GitHub):
 * - Lucide 1.96.0 (commit 92e9f3192b35c5ef10375626234e68bf29afde52): https://raw.githubusercontent.com/lucide-icons/lucide/1.96.0/icons/{house,clock}.svg
 * - Tabler 3.62.0 (commit 169bd1f5f60ebfd2db9c9f74b8eb0f10fd860621): https://raw.githubusercontent.com/tabler/tabler-icons/v3.62.0/icons/outline/{chart-dots,ball-football,sun,moon}.svg
 * - Phosphor 2.0.8 (commit d42782b2abe747d904b971ccab48b182a1455f86): https://raw.githubusercontent.com/phosphor-icons/core/v2.0.8/raw/regular/{bell,sun,moon}.svg
 * - Remix Icon 4.9.1 (commit 39eab8b69cadaa47e1bed6a41777b1cd22227c74): https://raw.githubusercontent.com/Remix-Design/RemixIcon/v4.9.1/icons/{Buildings/home-wifi-line,Media/notification-3-line,System/star-line,Others/bell-line}.svg
 * - Material Symbols (commit 10ecc14790612ca8fd164e3f4ffe9c16fc50d5b7), Heroicons 2.2.0 (commit 0435d4ca364a608cc75e2f8683d374e55abbae26) and Simple Icons 16.41.0 (commit 985fc8957a7caa1924d98da6c68887b68f1afa85) are represented by their Iconify bodies:
 *   their raw upstream files omit fill or hard-code #0F172A instead of using currentColor.
 */
import type { IconInput, ViewBox } from 'nsh-icon-lite'

export interface CorpusEntry {
  id: string
  set: string
  form: 'iconify' | 'svg' | 'data-percent' | 'data-base64'
  icon: IconInput
  draws: {
    shapes: number
    viewBox: ViewBox
    strokeWidth?: number
    stroke?: 'currentColor'
    fill?: 'currentColor'
    opacity?: number
    fillRule?: 'evenodd'
    strokeLinecap?: 'round'
  }
}

const LUCIDE_HOUSE_SVG = `<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
  <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
</svg>
`
const LUCIDE_CLOCK_SVG = `<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M12 6v6l4 2" />
</svg>
`
const TABLER_CHART_DOTS_SVG = `<!--
tags: [chart, graph, statistics, analytics, data, report, diagram, dots, scatter, plot, points, visualization]
category: Charts
version: "1.39"
unicode: "ee2f"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 3v18h18" />
  <path d="M7 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
  <path d="M17 7a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
  <path d="M12 15a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
  <path d="M10.16 10.62l2.34 2.88" />
  <path d="M15.088 13.328l2.837 -4.586" />
</svg>
`
const TABLER_BALL_FOOTBALL_SVG = `<!--
tags: [soccer, fifa, sport, game, sports, team-sport, play, match, athletics, ball, football]
category: Sport
version: "1.39"
unicode: "ee06"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
  <path d="M12 7l4.76 3.45l-1.76 5.55h-6l-1.76 -5.55l4.76 -3.45" />
  <path d="M12 7v-4m3 13l2.5 3m-.74 -8.55l3.74 -1.45m-11.44 7.05l-2.56 2.95m.74 -8.55l-3.74 -1.45" />
</svg>
`
const TABLER_SUN_SVG = `<!--
tags: [light-mode, light, theme, day, brightness, weather, sunny, bright, sun]
category: Weather
version: "1.0"
unicode: "eb30"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" />
  <path d="M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7" />
</svg>
`
const TABLER_MOON_SVG = `<!--
tags: [night, dark-mode, dark, theme, crescent, sleep, lunar, evening, moon]
category: Weather
version: "1.0"
unicode: "eaf8"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454l0 .008" />
</svg>
`
const PH_BELL_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><rect width="256" height="256" fill="none"/><path d="M96,192a32,32,0,0,0,64,0" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="16"/><path d="M56,104a72,72,0,0,1,144,0c0,35.82,8.3,64.6,14.9,76A8,8,0,0,1,208,192H48a8,8,0,0,1-6.88-12C47.71,168.6,56,139.81,56,104Z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="16"/></svg>`
const PH_SUN_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><rect width="256" height="256" fill="none"/><line x1="128" y1="40" x2="128" y2="16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="16"/><circle cx="128" cy="128" r="56" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="16"/><line x1="64" y1="64" x2="48" y2="48" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="16"/><line x1="64" y1="192" x2="48" y2="208" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="16"/><line x1="192" y1="64" x2="208" y2="48" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="16"/><line x1="192" y1="192" x2="208" y2="208" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="16"/><line x1="40" y1="128" x2="16" y2="128" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="16"/><line x1="128" y1="216" x2="128" y2="240" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="16"/><line x1="216" y1="128" x2="240" y2="128" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="16"/></svg>`
const PH_MOON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><rect width="256" height="256" fill="none"/><path d="M108.11,28.11A96.09,96.09,0,0,0,227.89,147.89,96,96,0,1,1,108.11,28.11Z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="16"/></svg>`
const RI_HOME_WIFI_LINE_SVG = `<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M6 19H18V9.15745L12 3.7029L6 9.15745V19ZM19 21H5C4.44772 21 4 20.5523 4 20V11L1 11L11.3273 1.6115C11.7087 1.26475 12.2913 1.26475 12.6727 1.6115L23 11L20 11V20C20 20.5523 19.5523 21 19 21ZM8 9.99998C11.866 9.99998 15 13.134 15 17H13C13 14.2386 10.7614 12 8 12V9.99998ZM8 14C9.65685 14 11 15.3431 11 17H8V14Z"/></svg>`
const RI_NOTIFICATION_3_LINE_SVG = `<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M20 17H22V19H2V17H4V10C4 5.58172 7.58172 2 12 2C16.4183 2 20 5.58172 20 10V17ZM18 17V10C18 6.68629 15.3137 4 12 4C8.68629 4 6 6.68629 6 10V17H18ZM9 21H15V23H9V21Z"/></svg>`
const RI_STAR_LINE_SVG = `<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12.0006 18.26L4.94715 22.2082L6.52248 14.2799L0.587891 8.7918L8.61493 7.84006L12.0006 0.5L15.3862 7.84006L23.4132 8.7918L17.4787 14.2799L19.054 22.2082L12.0006 18.26ZM12.0006 15.968L16.2473 18.3451L15.2988 13.5717L18.8719 10.2674L14.039 9.69434L12.0006 5.27502L9.96214 9.69434L5.12921 10.2674L8.70231 13.5717L7.75383 18.3451L12.0006 15.968Z"/></svg>`
const RI_BELL_LINE_SVG = `<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M14.1213 9.87865C18.4171 14.1744 20.9497 18.6066 19.7782 19.7782C19.3031 20.2532 18.2918 20.1192 16.971 19.5055C13.746 21.6451 9.44716 21.4873 6.38175 19.032L6.34315 19.071L4.92893 17.6568L4.96734 17.6174C2.51262 14.5521 2.35503 10.2537 4.49456 7.03005C3.88075 5.70797 3.74678 4.69685 4.22183 4.2218C5.34959 3.09404 9.49865 5.39866 13.639 9.40425L14.1213 9.87865ZM12.7071 11.2929C10.823 9.40876 8.86963 7.84195 7.23581 6.86954L7.05025 7.05023C4.55691 9.54357 4.33771 13.4499 6.39266 16.1917L8.23943 14.3462C8.06128 13.679 8.23392 12.9376 8.75736 12.4142C9.53841 11.6331 10.8047 11.6331 11.5858 12.4142C12.3668 13.1952 12.3668 14.4616 11.5858 15.2426C11.0626 15.7658 10.3218 15.9385 9.65487 15.7608L7.80749 17.6067C10.5493 19.6623 14.4562 19.4433 16.9497 16.9497L17.1286 16.7623L17.076 16.6734C16.1001 15.0582 14.5564 13.1422 12.7071 11.2929ZM19.7782 4.2218C20.5592 5.00285 20.5592 6.26918 19.7782 7.05023C19.7254 7.10299 19.6704 7.1522 19.6135 7.19783C21.2057 9.71504 21.4267 12.8522 20.276 15.5426C19.8994 14.8064 19.4347 14.0317 18.8899 13.2368C19.2795 11.0596 18.6326 8.73308 16.9497 7.05023C15.2669 5.36737 12.9404 4.72049 10.7627 5.10957C9.96765 4.56488 9.19311 4.10029 8.45731 3.72447C11.1478 2.57335 14.2849 2.79427 16.8039 4.38695C16.8478 4.32955 16.897 4.27457 16.9497 4.2218C17.7308 3.44075 18.9971 3.44075 19.7782 4.2218Z"/></svg>`

function dataPercent(svg: string): string {
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

function dataBase64(svg: string): string {
  return `data:image/svg+xml;base64,${btoa(svg)}`
}
const MATERIAL_SYMBOLS_1_2_103_APACHE_2_0 = 'Material Symbols 1.2.103 (Apache-2.0)'
const LUCIDE_1_96_0_ISC = 'Lucide 1.96.0 (ISC)'
const HEROICONS_OUTLINE_2_2_0_MIT = 'Heroicons Outline 2.2.0 (MIT)'
const HEROICONS_SOLID_2_2_0_MIT = 'Heroicons Solid 2.2.0 (MIT)'
const TABLER_3_62_0_MIT = 'Tabler 3.62.0 (MIT)'
const PHOSPHOR_REGULAR_2_0_8_MIT = 'Phosphor Regular 2.0.8 (MIT)'
const PHOSPHOR_DUOTONE_2_0_8_MIT = 'Phosphor Duotone 2.0.8 (MIT)'
const REMIX_ICON_4_9_1_APACHE_2_0 = 'Remix Icon 4.9.1 (Apache-2.0)'
const SIMPLE_ICONS_16_41_0_CC0_1_0 = 'Simple Icons 16.41.0 (CC0-1.0)'

export const corpusCommon: readonly CorpusEntry[] = [
  {
    id: 'material-symbols:home',
    set: MATERIAL_SYMBOLS_1_2_103_APACHE_2_0,
    form: 'iconify',
    icon: {
      body: `<path fill="currentColor" d="M4 21V9l8-6l8 6v12h-6v-7h-4v7z"/>`,
      width: 24,
      height: 24,
    },
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      fill: 'currentColor',
    },
  },
  {
    id: 'material-symbols:favorite',
    set: MATERIAL_SYMBOLS_1_2_103_APACHE_2_0,
    form: 'iconify',
    icon: {
      body: `<path fill="currentColor" d="m12 21l-1.45-1.3q-2.525-2.275-4.175-3.925T3.75 12.812T2.388 10.4T2 8.15Q2 5.8 3.575 4.225T7.5 2.65q1.3 0 2.475.55T12 4.75q.85-1 2.025-1.55t2.475-.55q2.35 0 3.925 1.575T22 8.15q0 1.15-.387 2.25t-1.363 2.412t-2.625 2.963T13.45 19.7z"/>`,
      width: 24,
      height: 24,
    },
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      fill: 'currentColor',
    },
  },
  {
    id: 'material-symbols:settings',
    set: MATERIAL_SYMBOLS_1_2_103_APACHE_2_0,
    form: 'iconify',
    icon: {
      body: `<path fill="currentColor" d="m9.25 22l-.4-3.2q-.325-.125-.612-.3t-.563-.375L4.7 19.375l-2.75-4.75l2.575-1.95Q4.5 12.5 4.5 12.338v-.675q0-.163.025-.338L1.95 9.375l2.75-4.75l2.975 1.25q.275-.2.575-.375t.6-.3l.4-3.2h5.5l.4 3.2q.325.125.613.3t.562.375l2.975-1.25l2.75 4.75l-2.575 1.95q.025.175.025.338v.674q0 .163-.05.338l2.575 1.95l-2.75 4.75l-2.95-1.25q-.275.2-.575.375t-.6.3l-.4 3.2zm2.8-6.5q1.45 0 2.475-1.025T15.55 12t-1.025-2.475T12.05 8.5q-1.475 0-2.488 1.025T8.55 12t1.013 2.475T12.05 15.5"/>`,
      width: 24,
      height: 24,
    },
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      fill: 'currentColor',
    },
  },
  {
    id: 'material-symbols:verified',
    set: MATERIAL_SYMBOLS_1_2_103_APACHE_2_0,
    form: 'iconify',
    icon: {
      body: `<path fill="currentColor" d="m8.6 22.5l-1.9-3.2l-3.6-.8l.35-3.7L1 12l2.45-2.8l-.35-3.7l3.6-.8l1.9-3.2L12 2.95l3.4-1.45l1.9 3.2l3.6.8l-.35 3.7L23 12l-2.45 2.8l.35 3.7l-3.6.8l-1.9 3.2l-3.4-1.45zm2.35-6.95L16.6 9.9l-1.4-1.45l-4.25 4.25l-2.15-2.1L7.4 12z"/>`,
      width: 24,
      height: 24,
    },
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      fill: 'currentColor',
    },
  },
  {
    id: 'material-symbols:star',
    set: MATERIAL_SYMBOLS_1_2_103_APACHE_2_0,
    form: 'iconify',
    icon: {
      body: `<path fill="currentColor" d="m5.825 21l1.625-7.025L2 9.25l7.2-.625L12 2l2.8 6.625l7.2.625l-5.45 4.725L18.175 21L12 17.275z"/>`,
      width: 24,
      height: 24,
    },
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      fill: 'currentColor',
    },
  },
  {
    id: 'lucide:house',
    set: LUCIDE_1_96_0_ISC,
    form: 'iconify',
    icon: {
      body: `<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></g>`,
      width: 24,
      height: 24,
    },
    draws: {
      shapes: 2,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      strokeWidth: 2,
      stroke: 'currentColor',
      strokeLinecap: 'round',
    },
  },
  {
    id: 'lucide:house-svg',
    set: LUCIDE_1_96_0_ISC,
    form: 'svg',
    icon: LUCIDE_HOUSE_SVG,
    draws: {
      shapes: 2,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      strokeWidth: 2,
      stroke: 'currentColor',
      strokeLinecap: 'round',
    },
  },
  {
    id: 'lucide:house-data-percent',
    set: LUCIDE_1_96_0_ISC,
    form: 'data-percent',
    icon: dataPercent(LUCIDE_HOUSE_SVG),
    draws: {
      shapes: 2,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      strokeWidth: 2,
      stroke: 'currentColor',
      strokeLinecap: 'round',
    },
  },
  {
    id: 'lucide:clock',
    set: LUCIDE_1_96_0_ISC,
    form: 'iconify',
    icon: {
      body: `<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></g>`,
      width: 24,
      height: 24,
    },
    draws: {
      shapes: 2,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      strokeWidth: 2,
      stroke: 'currentColor',
      strokeLinecap: 'round',
    },
  },
  {
    id: 'lucide:clock-svg',
    set: LUCIDE_1_96_0_ISC,
    form: 'svg',
    icon: LUCIDE_CLOCK_SVG,
    draws: {
      shapes: 2,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      strokeWidth: 2,
      stroke: 'currentColor',
      strokeLinecap: 'round',
    },
  },
  {
    id: 'lucide:clock-data-base64',
    set: LUCIDE_1_96_0_ISC,
    form: 'data-base64',
    icon: dataBase64(LUCIDE_CLOCK_SVG),
    draws: {
      shapes: 2,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      strokeWidth: 2,
      stroke: 'currentColor',
      strokeLinecap: 'round',
    },
  },
  {
    id: 'lucide:heart',
    set: LUCIDE_1_96_0_ISC,
    form: 'iconify',
    icon: {
      body: `<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676a.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/>`,
      width: 24,
      height: 24,
    },
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      strokeWidth: 2,
      stroke: 'currentColor',
      strokeLinecap: 'round',
    },
  },
  {
    id: 'lucide:battery-charging',
    set: LUCIDE_1_96_0_ISC,
    form: 'iconify',
    icon: {
      body: `<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m11 7l-3 5h4l-3 5m5.856-11H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.935M22 14v-4M5.14 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.936"/>`,
      width: 24,
      height: 24,
    },
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      strokeWidth: 2,
      stroke: 'currentColor',
      strokeLinecap: 'round',
    },
  },
  {
    id: 'lucide:shield-check',
    set: LUCIDE_1_96_0_ISC,
    form: 'iconify',
    icon: {
      body: `<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12l2 2l4-4"/></g>`,
      width: 24,
      height: 24,
    },
    draws: {
      shapes: 2,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      strokeWidth: 2,
      stroke: 'currentColor',
      strokeLinecap: 'round',
    },
  },
  {
    id: 'heroicons-outline:home',
    set: HEROICONS_OUTLINE_2_2_0_MIT,
    form: 'iconify',
    icon: {
      body: `<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m3 12l2-2m0 0l7-7l7 7M5 10v10a1 1 0 0 0 1 1h3m10-11l2 2m-2-2v10a1 1 0 0 1-1 1h-3m-6 0a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1m-6 0h6"/>`,
      width: 24,
      height: 24,
    },
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      strokeWidth: 2,
      stroke: 'currentColor',
      strokeLinecap: 'round',
    },
  },
  {
    id: 'heroicons-outline:heart',
    set: HEROICONS_OUTLINE_2_2_0_MIT,
    form: 'iconify',
    icon: {
      body: `<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 0 0 0 6.364L12 20.364l7.682-7.682a4.5 4.5 0 0 0-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 0 0-6.364 0"/>`,
      width: 24,
      height: 24,
    },
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      strokeWidth: 2,
      stroke: 'currentColor',
      strokeLinecap: 'round',
    },
  },
  {
    id: 'heroicons-outline:bell',
    set: HEROICONS_OUTLINE_2_2_0_MIT,
    form: 'iconify',
    icon: {
      body: `<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.03 2.03 0 0 1 18 14.158V11a6 6 0 0 0-4-5.659V5a2 2 0 1 0-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 1 1-6 0v-1m6 0H9"/>`,
      width: 24,
      height: 24,
    },
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      strokeWidth: 2,
      stroke: 'currentColor',
      strokeLinecap: 'round',
    },
  },
  {
    id: 'heroicons-outline:check',
    set: HEROICONS_OUTLINE_2_2_0_MIT,
    form: 'iconify',
    icon: {
      body: `<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m5 13l4 4L19 7"/>`,
      width: 24,
      height: 24,
    },
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      strokeWidth: 2,
      stroke: 'currentColor',
      strokeLinecap: 'round',
    },
  },
  {
    id: 'heroicons-solid:home',
    set: HEROICONS_SOLID_2_2_0_MIT,
    form: 'iconify',
    icon: {
      body: `<path fill="currentColor" d="M10.707 2.293a1 1 0 0 0-1.414 0l-7 7a1 1 0 0 0 1.414 1.414L4 10.414V17a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-6.586l.293.293a1 1 0 0 0 1.414-1.414z"/>`,
      width: 20,
      height: 20,
    },
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 20, height: 20 },
      fill: 'currentColor',
    },
  },
  {
    id: 'heroicons-solid:heart',
    set: HEROICONS_SOLID_2_2_0_MIT,
    form: 'iconify',
    icon: {
      body: `<path fill="currentColor" fill-rule="evenodd" d="M3.172 5.172a4 4 0 0 1 5.656 0L10 6.343l1.172-1.171a4 4 0 1 1 5.656 5.656L10 17.657l-6.828-6.829a4 4 0 0 1 0-5.656" clip-rule="evenodd"/>`,
      width: 20,
      height: 20,
    },
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 20, height: 20 },
      fill: 'currentColor',
      fillRule: 'evenodd',
    },
  },
  {
    id: 'heroicons-solid:bell',
    set: HEROICONS_SOLID_2_2_0_MIT,
    form: 'iconify',
    icon: {
      body: `<path fill="currentColor" d="M10 2a6 6 0 0 0-6 6v3.586l-.707.707A1 1 0 0 0 4 14h12a1 1 0 0 0 .707-1.707L16 11.586V8a6 6 0 0 0-6-6m0 16a3 3 0 0 1-3-3h6a3 3 0 0 1-3 3"/>`,
      width: 20,
      height: 20,
    },
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 20, height: 20 },
      fill: 'currentColor',
    },
  },
  {
    id: 'heroicons-solid:check',
    set: HEROICONS_SOLID_2_2_0_MIT,
    form: 'iconify',
    icon: {
      body: `<path fill="currentColor" fill-rule="evenodd" d="M16.707 5.293a1 1 0 0 1 0 1.414l-8 8a1 1 0 0 1-1.414 0l-4-4a1 1 0 0 1 1.414-1.414L8 12.586l7.293-7.293a1 1 0 0 1 1.414 0" clip-rule="evenodd"/>`,
      width: 20,
      height: 20,
    },
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 20, height: 20 },
      fill: 'currentColor',
      fillRule: 'evenodd',
    },
  },
  {
    id: 'tabler:home',
    set: TABLER_3_62_0_MIT,
    form: 'iconify',
    icon: {
      body: `<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M5 12H3l9-9l9 9h-2M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/><path d="M9 21v-6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v6"/></g>`,
      width: 24,
      height: 24,
    },
    draws: {
      shapes: 2,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      strokeWidth: 2,
      stroke: 'currentColor',
      strokeLinecap: 'round',
    },
  },
  {
    id: 'tabler:heart',
    set: TABLER_3_62_0_MIT,
    form: 'iconify',
    icon: {
      body: `<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.5 12.572L12 20l-7.5-7.428A5 5 0 1 1 12 6.006a5 5 0 1 1 7.5 6.572"/>`,
      width: 24,
      height: 24,
    },
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      strokeWidth: 2,
      stroke: 'currentColor',
      strokeLinecap: 'round',
    },
  },
  {
    id: 'tabler:search',
    set: TABLER_3_62_0_MIT,
    form: 'iconify',
    icon: {
      body: `<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0-14 0m18 11l-6-6"/>`,
      width: 24,
      height: 24,
    },
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      strokeWidth: 2,
      stroke: 'currentColor',
      strokeLinecap: 'round',
    },
  },
  {
    id: 'tabler:settings',
    set: TABLER_3_62_0_MIT,
    form: 'iconify',
    icon: {
      body: `<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 0 0-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 0 0-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 0 0-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 0 0-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 0 0 1.066-2.573c-.94-1.543.826-3.31 2.37-2.37c1 .608 2.296.07 2.572-1.065"/><path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0-6 0"/></g>`,
      width: 24,
      height: 24,
    },
    draws: {
      shapes: 2,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      strokeWidth: 2,
      stroke: 'currentColor',
      strokeLinecap: 'round',
    },
  },
  {
    id: 'tabler:chart-dots',
    set: TABLER_3_62_0_MIT,
    form: 'svg',
    icon: TABLER_CHART_DOTS_SVG,
    draws: {
      shapes: 6,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      strokeWidth: 2,
      stroke: 'currentColor',
      strokeLinecap: 'round',
    },
  },
  {
    id: 'tabler:ball-football',
    set: TABLER_3_62_0_MIT,
    form: 'svg',
    icon: TABLER_BALL_FOOTBALL_SVG,
    draws: {
      shapes: 3,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      strokeWidth: 2,
      stroke: 'currentColor',
      strokeLinecap: 'round',
    },
  },
  {
    id: 'tabler:sun',
    set: TABLER_3_62_0_MIT,
    form: 'data-percent',
    icon: dataPercent(TABLER_SUN_SVG),
    draws: {
      shapes: 2,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      strokeWidth: 2,
      stroke: 'currentColor',
      strokeLinecap: 'round',
    },
  },
  {
    id: 'tabler:moon',
    set: TABLER_3_62_0_MIT,
    form: 'data-base64',
    icon: dataBase64(TABLER_MOON_SVG),
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      strokeWidth: 2,
      stroke: 'currentColor',
      strokeLinecap: 'round',
    },
  },
  {
    id: 'ph:house',
    set: PHOSPHOR_REGULAR_2_0_8_MIT,
    form: 'iconify',
    icon: {
      body: `<path fill="currentColor" d="m219.31 108.68l-80-80a16 16 0 0 0-22.62 0l-80 80A15.87 15.87 0 0 0 32 120v96a8 8 0 0 0 8 8h64a8 8 0 0 0 8-8v-56h32v56a8 8 0 0 0 8 8h64a8 8 0 0 0 8-8v-96a15.87 15.87 0 0 0-4.69-11.32M208 208h-48v-56a8 8 0 0 0-8-8h-48a8 8 0 0 0-8 8v56H48v-88l80-80l80 80Z"/>`,
      width: 256,
      height: 256,
    },
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 256, height: 256 },
      fill: 'currentColor',
    },
  },
  {
    id: 'ph:heart',
    set: PHOSPHOR_REGULAR_2_0_8_MIT,
    form: 'iconify',
    icon: {
      body: `<path fill="currentColor" d="M178 40c-20.65 0-38.73 8.88-50 23.89C116.73 48.88 98.65 40 78 40a62.07 62.07 0 0 0-62 62c0 70 103.79 126.66 108.21 129a8 8 0 0 0 7.58 0C136.21 228.66 240 172 240 102a62.07 62.07 0 0 0-62-62m-50 174.8c-18.26-10.64-96-59.11-96-112.8a46.06 46.06 0 0 1 46-46c19.45 0 35.78 10.36 42.6 27a8 8 0 0 0 14.8 0c6.82-16.67 23.15-27 42.6-27a46.06 46.06 0 0 1 46 46c0 53.61-77.76 102.15-96 112.8"/>`,
      width: 256,
      height: 256,
    },
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 256, height: 256 },
      fill: 'currentColor',
    },
  },
  {
    id: 'ph:cube',
    set: PHOSPHOR_REGULAR_2_0_8_MIT,
    form: 'iconify',
    icon: {
      body: `<path fill="currentColor" d="m223.68 66.15l-88-48.15a15.88 15.88 0 0 0-15.36 0l-88 48.17a16 16 0 0 0-8.32 14v95.64a16 16 0 0 0 8.32 14l88 48.17a15.88 15.88 0 0 0 15.36 0l88-48.17a16 16 0 0 0 8.32-14V80.18a16 16 0 0 0-8.32-14.03M128 32l80.34 44L128 120L47.66 76ZM40 90l80 43.78v85.79l-80-43.75Zm96 129.57v-85.75L216 90v85.78Z"/>`,
      width: 256,
      height: 256,
    },
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 256, height: 256 },
      fill: 'currentColor',
    },
  },
  {
    id: 'ph:globe-hemisphere-west',
    set: PHOSPHOR_REGULAR_2_0_8_MIT,
    form: 'iconify',
    icon: {
      body: `<path fill="currentColor" d="M128 24a104 104 0 1 0 104 104A104.11 104.11 0 0 0 128 24m88 104a87.6 87.6 0 0 1-6.4 32.94l-44.7-27.49a15.9 15.9 0 0 0-6.24-2.23l-22.82-3.08a16.11 16.11 0 0 0-16 7.86h-8.72l-3.8-7.86a15.91 15.91 0 0 0-11-8.67l-8-1.73L96.14 104h16.71a16.06 16.06 0 0 0 7.73-2l12.25-6.76a16.6 16.6 0 0 0 3-2.14l26.91-24.34A15.93 15.93 0 0 0 166 49.1l-.36-.65A88.11 88.11 0 0 1 216 128m-72.69-86.66L152 56.9l-26.91 24.34L112.85 88H96.14a16 16 0 0 0-13.88 8l-8.73 15.23l-10.15-27.04l10.94-25.87a87.87 87.87 0 0 1 69-17ZM40 128a87.5 87.5 0 0 1 8.54-37.8l11.34 30.27a16 16 0 0 0 11.62 10l21.43 4.61l3.81 7.92a16.09 16.09 0 0 0 14.4 9h1.48l-7.23 16.23a16 16 0 0 0 2.86 17.37l.14.14l19.61 20.2l-1.94 10A88.11 88.11 0 0 1 40 128m102.58 86.78l1.13-5.81a16.09 16.09 0 0 0-4-13.9a2 2 0 0 1-.14-.14L120 174.74L133.7 144l22.82 3.08l45.72 28.12a88.18 88.18 0 0 1-59.66 39.58"/>`,
      width: 256,
      height: 256,
    },
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 256, height: 256 },
      fill: 'currentColor',
    },
  },
  {
    id: 'ph:bell',
    set: PHOSPHOR_REGULAR_2_0_8_MIT,
    form: 'svg',
    icon: PH_BELL_SVG,
    draws: {
      shapes: 2,
      viewBox: { x: 0, y: 0, width: 256, height: 256 },
      strokeWidth: 16,
      stroke: 'currentColor',
      strokeLinecap: 'round',
    },
  },
  {
    id: 'ph:sun',
    set: PHOSPHOR_REGULAR_2_0_8_MIT,
    form: 'svg',
    icon: PH_SUN_SVG,
    draws: {
      shapes: 9,
      viewBox: { x: 0, y: 0, width: 256, height: 256 },
      strokeWidth: 16,
      stroke: 'currentColor',
      strokeLinecap: 'round',
    },
  },
  {
    id: 'ph:moon',
    set: PHOSPHOR_REGULAR_2_0_8_MIT,
    form: 'data-percent',
    icon: dataPercent(PH_MOON_SVG),
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 256, height: 256 },
      strokeWidth: 16,
      stroke: 'currentColor',
      strokeLinecap: 'round',
    },
  },
  {
    id: 'ph-duotone:house-duotone',
    set: PHOSPHOR_DUOTONE_2_0_8_MIT,
    form: 'iconify',
    icon: {
      body: `<g fill="currentColor"><path d="M216 120v96h-64v-64h-48v64H40v-96a8 8 0 0 1 2.34-5.66l80-80a8 8 0 0 1 11.32 0l80 80A8 8 0 0 1 216 120" opacity=".2"/><path d="m219.31 108.68l-80-80a16 16 0 0 0-22.62 0l-80 80A15.87 15.87 0 0 0 32 120v96a8 8 0 0 0 8 8h64a8 8 0 0 0 8-8v-56h32v56a8 8 0 0 0 8 8h64a8 8 0 0 0 8-8v-96a15.87 15.87 0 0 0-4.69-11.32M208 208h-48v-56a8 8 0 0 0-8-8h-48a8 8 0 0 0-8 8v56H48v-88l80-80l80 80Z"/></g>`,
      width: 256,
      height: 256,
    },
    draws: {
      shapes: 2,
      viewBox: { x: 0, y: 0, width: 256, height: 256 },
      fill: 'currentColor',
    },
  },
  {
    id: 'ph-duotone:heart-duotone',
    set: PHOSPHOR_DUOTONE_2_0_8_MIT,
    form: 'iconify',
    icon: {
      body: `<g fill="currentColor"><path d="M232 102c0 66-104 122-104 122S24 168 24 102a54 54 0 0 1 54-54c22.59 0 41.94 12.31 50 32c8.06-19.69 27.41-32 50-32a54 54 0 0 1 54 54" opacity=".2"/><path d="M178 40c-20.65 0-38.73 8.88-50 23.89C116.73 48.88 98.65 40 78 40a62.07 62.07 0 0 0-62 62c0 70 103.79 126.66 108.21 129a8 8 0 0 0 7.58 0C136.21 228.66 240 172 240 102a62.07 62.07 0 0 0-62-62m-50 174.8c-18.26-10.64-96-59.11-96-112.8a46.06 46.06 0 0 1 46-46c19.45 0 35.78 10.36 42.6 27a8 8 0 0 0 14.8 0c6.82-16.67 23.15-27 42.6-27a46.06 46.06 0 0 1 46 46c0 53.61-77.76 102.15-96 112.8"/></g>`,
      width: 256,
      height: 256,
    },
    draws: {
      shapes: 2,
      viewBox: { x: 0, y: 0, width: 256, height: 256 },
      fill: 'currentColor',
    },
  },
  {
    id: 'ph-duotone:cube-duotone',
    set: PHOSPHOR_DUOTONE_2_0_8_MIT,
    form: 'iconify',
    icon: {
      body: `<g fill="currentColor"><path d="M128 129.09V232a8 8 0 0 1-3.84-1l-88-48.16a8 8 0 0 1-4.16-7V80.2a8 8 0 0 1 .7-3.27Z" opacity=".2"/><path d="m223.68 66.15l-88-48.15a15.88 15.88 0 0 0-15.36 0l-88 48.17a16 16 0 0 0-8.32 14v95.64a16 16 0 0 0 8.32 14l88 48.17a15.88 15.88 0 0 0 15.36 0l88-48.17a16 16 0 0 0 8.32-14V80.18a16 16 0 0 0-8.32-14.03M128 32l80.34 44L128 120L47.66 76ZM40 90l80 43.78v85.79l-80-43.75Zm96 129.57v-85.75L216 90v85.78Z"/></g>`,
      width: 256,
      height: 256,
    },
    draws: {
      shapes: 2,
      viewBox: { x: 0, y: 0, width: 256, height: 256 },
      fill: 'currentColor',
    },
  },
  {
    id: 'ph-duotone:globe-hemisphere-west-duotone',
    set: PHOSPHOR_DUOTONE_2_0_8_MIT,
    form: 'iconify',
    icon: {
      body: `<g fill="currentColor"><path d="M213.09 172.48a96 96 0 0 1-80.41 51.41l3.17-16.44a8 8 0 0 0-2-6.95l-19.74-20.33a8 8 0 0 1-1.44-8.69l13.7-30.74a8 8 0 0 1 8.38-4.67l22.82 3.08a8.1 8.1 0 0 1 3.12 1.11ZM116.71 95L129 88.24a7.5 7.5 0 0 0 1.5-1.07l26.91-24.33A8 8 0 0 0 159 53l-10.5-18.81A96.6 96.6 0 0 0 128 32a95.6 95.6 0 0 0-60.22 21.23L56 81.08a8 8 0 0 0-.12 5.92l11.5 30.67a8 8 0 0 0 5.81 5l2.69.58L89.2 100a8 8 0 0 1 6.94-4h16.71a7.9 7.9 0 0 0 3.86-1" opacity=".2"/><path d="M128 24a104 104 0 1 0 104 104A104.11 104.11 0 0 0 128 24m88 104a87.6 87.6 0 0 1-6.4 32.94l-44.7-27.49a15.9 15.9 0 0 0-6.24-2.23l-22.82-3.08a16.11 16.11 0 0 0-16 7.86h-8.72l-3.8-7.86a15.91 15.91 0 0 0-11-8.67l-8-1.73L96.14 104h16.71a16.06 16.06 0 0 0 7.73-2l12.25-6.76a16.6 16.6 0 0 0 3-2.14l26.91-24.34A15.93 15.93 0 0 0 166 49.1l-.36-.65A88.11 88.11 0 0 1 216 128m-72.69-86.66L152 56.9l-26.91 24.34L112.85 88H96.14a16 16 0 0 0-13.88 8l-8.73 15.23l-10.15-27.04l10.94-25.87a87.87 87.87 0 0 1 69-17ZM40 128a87.5 87.5 0 0 1 8.54-37.8l11.34 30.27a16 16 0 0 0 11.62 10l21.43 4.61l3.81 7.92a16.09 16.09 0 0 0 14.4 9h1.48l-7.23 16.23a16 16 0 0 0 2.86 17.37l.14.14l19.61 20.2l-1.94 10A88.11 88.11 0 0 1 40 128m102.58 86.78l1.13-5.81a16.09 16.09 0 0 0-4-13.9a2 2 0 0 1-.14-.14L120 174.74L133.7 144l22.82 3.08l45.72 28.12a88.18 88.18 0 0 1-59.66 39.58"/></g>`,
      width: 256,
      height: 256,
    },
    draws: {
      shapes: 2,
      viewBox: { x: 0, y: 0, width: 256, height: 256 },
      fill: 'currentColor',
    },
  },
  {
    id: 'ri:home-line',
    set: REMIX_ICON_4_9_1_APACHE_2_0,
    form: 'iconify',
    icon: {
      body: `<path fill="currentColor" d="M21 20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.49a1 1 0 0 1 .386-.79l8-6.223a1 1 0 0 1 1.228 0l8 6.223a1 1 0 0 1 .386.79zm-2-1V9.978l-7-5.444l-7 5.444V19z"/>`,
      width: 24,
      height: 24,
    },
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      fill: 'currentColor',
    },
  },
  {
    id: 'ri:heart-line',
    set: REMIX_ICON_4_9_1_APACHE_2_0,
    form: 'iconify',
    icon: {
      body: `<path fill="currentColor" d="M12.001 4.529a6 6 0 0 1 8.242.228a6 6 0 0 1 .236 8.236l-8.48 8.492l-8.478-8.492a6 6 0 0 1 8.48-8.464m6.826 1.641a4 4 0 0 0-5.49-.153l-1.335 1.198l-1.336-1.197a4 4 0 0 0-5.686 5.605L12 18.654l7.02-7.03a4 4 0 0 0-.193-5.454"/>`,
      width: 24,
      height: 24,
    },
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      fill: 'currentColor',
    },
  },
  {
    id: 'ri:search-line',
    set: REMIX_ICON_4_9_1_APACHE_2_0,
    form: 'iconify',
    icon: {
      body: `<path fill="currentColor" d="m18.031 16.617l4.283 4.282l-1.415 1.415l-4.282-4.283A8.96 8.96 0 0 1 11 20c-4.968 0-9-4.032-9-9s4.032-9 9-9s9 4.032 9 9a8.96 8.96 0 0 1-1.969 5.617m-2.006-.742A6.98 6.98 0 0 0 18 11c0-3.867-3.133-7-7-7s-7 3.133-7 7s3.133 7 7 7a6.98 6.98 0 0 0 4.875-1.975z"/>`,
      width: 24,
      height: 24,
    },
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      fill: 'currentColor',
    },
  },
  {
    id: 'ri:home-wifi-line',
    set: REMIX_ICON_4_9_1_APACHE_2_0,
    form: 'svg',
    icon: RI_HOME_WIFI_LINE_SVG,
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      fill: 'currentColor',
    },
  },
  {
    id: 'ri:home-wifi-line-data-percent',
    set: REMIX_ICON_4_9_1_APACHE_2_0,
    form: 'data-percent',
    icon: dataPercent(RI_HOME_WIFI_LINE_SVG),
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      fill: 'currentColor',
    },
  },
  {
    id: 'ri:notification-3-line',
    set: REMIX_ICON_4_9_1_APACHE_2_0,
    form: 'svg',
    icon: RI_NOTIFICATION_3_LINE_SVG,
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      fill: 'currentColor',
    },
  },
  {
    id: 'ri:notification-3-line-data-base64',
    set: REMIX_ICON_4_9_1_APACHE_2_0,
    form: 'data-base64',
    icon: dataBase64(RI_NOTIFICATION_3_LINE_SVG),
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      fill: 'currentColor',
    },
  },
  {
    id: 'ri:star-line',
    set: REMIX_ICON_4_9_1_APACHE_2_0,
    form: 'svg',
    icon: RI_STAR_LINE_SVG,
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      fill: 'currentColor',
    },
  },
  {
    id: 'ri:star-line-data-base64',
    set: REMIX_ICON_4_9_1_APACHE_2_0,
    form: 'data-base64',
    icon: dataBase64(RI_STAR_LINE_SVG),
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      fill: 'currentColor',
    },
  },
  {
    id: 'ri:bell-line',
    set: REMIX_ICON_4_9_1_APACHE_2_0,
    form: 'data-base64',
    icon: dataBase64(RI_BELL_LINE_SVG),
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      fill: 'currentColor',
    },
  },
  {
    id: 'simple-icons:github',
    set: SIMPLE_ICONS_16_41_0_CC0_1_0,
    form: 'iconify',
    icon: {
      body: `<path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12c0 5.303 3.438 9.8 8.205 11.385c.6.113.82-.258.82-.577c0-.285-.01-1.04-.015-2.04c-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729c1.205.084 1.838 1.236 1.838 1.236c1.07 1.835 2.809 1.305 3.495.998c.108-.776.417-1.305.76-1.605c-2.665-.3-5.466-1.332-5.466-5.93c0-1.31.465-2.38 1.235-3.22c-.135-.303-.54-1.523.105-3.176c0 0 1.005-.322 3.3 1.23c.96-.267 1.98-.399 3-.405c1.02.006 2.04.138 3 .405c2.28-1.552 3.285-1.23 3.285-1.23c.645 1.653.24 2.873.12 3.176c.765.84 1.23 1.91 1.23 3.22c0 4.61-2.805 5.625-5.475 5.92c.42.36.81 1.096.81 2.22c0 1.606-.015 2.896-.015 3.286c0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>`,
      width: 24,
      height: 24,
    },
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      fill: 'currentColor',
    },
  },
  {
    id: 'simple-icons:openai',
    set: SIMPLE_ICONS_16_41_0_CC0_1_0,
    form: 'iconify',
    icon: {
      body: `<path fill="currentColor" d="M22.282 9.821a6 6 0 0 0-.516-4.91a6.05 6.05 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a6 6 0 0 0-3.998 2.9a6.05 6.05 0 0 0 .743 7.097a5.98 5.98 0 0 0 .51 4.911a6.05 6.05 0 0 0 6.515 2.9A6 6 0 0 0 13.26 24a6.06 6.06 0 0 0 5.772-4.206a6 6 0 0 0 3.997-2.9a6.06 6.06 0 0 0-.747-7.073M13.26 22.43a4.48 4.48 0 0 1-2.876-1.04l.141-.081l4.779-2.758a.8.8 0 0 0 .392-.681v-6.737l2.02 1.168a.07.07 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494M3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085l4.783 2.759a.77.77 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646M2.34 7.896a4.5 4.5 0 0 1 2.366-1.973V11.6a.77.77 0 0 0 .388.677l5.815 3.354l-2.02 1.168a.08.08 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.08.08 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667m2.01-3.023l-.141-.085l-4.774-2.782a.78.78 0 0 0-.785 0L9.409 9.23V6.897a.07.07 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.8.8 0 0 0-.393.681zm1.097-2.365l2.602-1.5l2.607 1.5v2.999l-2.597 1.5l-2.607-1.5Z"/>`,
      width: 24,
      height: 24,
    },
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      fill: 'currentColor',
    },
  },
  {
    id: 'simple-icons:apple',
    set: SIMPLE_ICONS_16_41_0_CC0_1_0,
    form: 'iconify',
    icon: {
      body: `<path fill="currentColor" d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04c-2.04.027-3.91 1.183-4.961 3.014c-2.117 3.675-.546 9.103 1.519 12.09c1.013 1.454 2.208 3.09 3.792 3.039c1.52-.065 2.09-.987 3.935-.987c1.831 0 2.35.987 3.96.948c1.637-.026 2.676-1.48 3.676-2.948c1.156-1.688 1.636-3.325 1.662-3.415c-.039-.013-3.182-1.221-3.22-4.857c-.026-3.04 2.48-4.494 2.597-4.559c-1.429-2.09-3.623-2.324-4.39-2.376c-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83c-1.207.052-2.662.805-3.532 1.818c-.78.896-1.454 2.338-1.273 3.714c1.338.104 2.715-.688 3.559-1.701"/>`,
      width: 24,
      height: 24,
    },
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      fill: 'currentColor',
    },
  },
  {
    id: 'simple-icons:google',
    set: SIMPLE_ICONS_16_41_0_CC0_1_0,
    form: 'iconify',
    icon: {
      body: `<path fill="currentColor" d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133c-1.147 1.147-2.933 2.4-6.053 2.4c-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0C5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36c2.16-2.16 2.84-5.213 2.84-7.667c0-.76-.053-1.467-.173-2.053z"/>`,
      width: 24,
      height: 24,
    },
    draws: {
      shapes: 1,
      viewBox: { x: 0, y: 0, width: 24, height: 24 },
      fill: 'currentColor',
    },
  },
]
