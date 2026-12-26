/**
 * Real-world gnarly icons from upstream sets, in the shape `./corpus-tricky`
 * defines: the ones the Canvas draws and the ones beyond it, each verbatim
 * from its source.
 *
 * Sources (unpkg `@iconify-json/<set>@<version>/icons.json`, with the set's
 * license; the raw svg is from the GitHub repository at the pinned commit):
 * - material-symbols@1.2.103 (Apache-2.0)
 * - ph@1.2.2 (MIT)
 * - simple-icons@1.2.107 (CC0-1.0)
 * - tabler@1.2.54 (MIT)
 * - carbon@1.2.30 (Apache-2.0)
 * - bi@1.2.7 (MIT)
 * - ri@1.2.10 (Apache-2.0)
 * - heroicons@1.2.3 (MIT)
 * - heroicons-solid@1.2.1 (MIT)
 * - twemoji@1.2.5 (CC-BY-4.0)
 * - emojione@1.2.3 (CC-BY-4.0)
 * - noto@1.2.10 (Apache-2.0)
 * - fluent-emoji@1.2.7 (MIT)
 * - logos@1.2.21 (CC0-1.0)
 * - vscode-icons@1.2.110 (MIT)
 * - material-icon-theme@1.2.78 (MIT)
 * - svg-spinners@1.2.4 (MIT)
 * - google/material-design-icons@10ecc14790612ca8fd164e3f4ffe9c16fc50d5b7
 *   symbols/web/settings/materialsymbolsrounded/settings_24px.svg (Apache-2.0)
 */
import type { TrickyEntry } from './corpus-tricky'

/** The raw Material Symbols Rounded settings file, viewBox "0 -960 960 960" and no fill attribute. */
const MATERIAL_SYMBOLS_RAW_SETTINGS = `<svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 -960 960 960" width="24"><path d="M433-80q-27 0-46.5-18T363-142l-9-66q-13-5-24.5-12T307-235l-62 26q-25 11-50 2t-39-32l-47-82q-14-23-8-49t27-43l53-40q-1-7-1-13.5v-27q0-6.5 1-13.5l-53-40q-21-17-27-43t8-49l47-82q14-23 39-32t50 2l62 26q11-8 23-15t24-12l9-66q4-26 23.5-44t46.5-18h94q27 0 46.5 18t23.5 44l9 66q13 5 24.5 12t22.5 15l62-26q25-11 50-2t39 32l47 82q14 23 8 49t-27 43l-53 40q1 7 1 13.5v27q0 6.5-2 13.5l53 40q21 17 27 43t-8 49l-48 82q-14 23-39 32t-50-2l-60-26q-11 8-23 15t-24 12l-9 66q-4 26-23.5 44T527-80h-94Zm7-80h79l14-106q31-8 57.5-23.5T639-327l99 41 39-68-86-65q5-14 7-29.5t2-31.5q0-16-2-31.5t-7-29.5l86-65-39-68-99 42q-22-23-48.5-38.5T533-694l-13-106h-79l-14 106q-31 8-57.5 23.5T321-633l-99-41-39 68 86 64q-5 15-7 30t-2 32q0 16 2 31t7 30l-86 65 39 68 99-42q22 23 48.5 38.5T427-266l13 106Zm42-180q58 0 99-41t41-99q0-58-41-99t-99-41q-59 0-99.5 41T342-480q0 58 40.5 99t99.5 41Zm-2-140Z"/></svg>`

/** The real-world icons the Canvas draws. */
export const trickyRealCanvas: readonly TrickyEntry[] = [
  // Material Symbols settings: one <path> of compact relative commands and implicit repeats (`m9.25 22l-.4-3.2q-.325-.125-.612-.3t-.563-.375L4.7 19.375`).
  {
    id: 'material-symbols-settings',
    why: 'Material Symbols settings: one <path> of compact relative commands and implicit repeats (`m9.25 22l-.4-3.2q-.325-.125-.612-.3t-.563-.375L4.7 19.375`).',
    icon: { body: `<path fill="currentColor" d="m9.25 22l-.4-3.2q-.325-.125-.612-.3t-.563-.375L4.7 19.375l-2.75-4.75l2.575-1.95Q4.5 12.5 4.5 12.338v-.675q0-.163.025-.338L1.95 9.375l2.75-4.75l2.975 1.25q.275-.2.575-.375t.6-.3l.4-3.2h5.5l.4 3.2q.325.125.613.3t.562.375l2.975-1.25l2.75 4.75l-2.575 1.95q.025.175.025.338v.674q0 .163-.05.338l2.575 1.95l-2.75 4.75l-2.95-1.25q-.275.2-.575.375t-.6.3l-.4 3.2zm2.8-6.5q1.45 0 2.475-1.025T15.55 12t-1.025-2.475T12.05 8.5q-1.475 0-2.488 1.025T8.55 12t1.013 2.475T12.05 15.5"/>`, width: 24, height: 24 },
    mode: 'canvas',
    pixels: 'ink',
  },
  // Material Symbols verified: a jagged badge path set in the same tight relative syntax (`l2.45-2.8l-.35-3.7l3.6-.8l1.9-3.2L12 2.95`).
  {
    id: 'material-symbols-verified',
    why: 'Material Symbols verified: a jagged badge path set in the same tight relative syntax (`l2.45-2.8l-.35-3.7l3.6-.8l1.9-3.2L12 2.95`).',
    icon: { body: `<path fill="currentColor" d="m8.6 22.5l-1.9-3.2l-3.6-.8l.35-3.7L1 12l2.45-2.8l-.35-3.7l3.6-.8l1.9-3.2L12 2.95l3.4-1.45l1.9 3.2l3.6.8l-.35 3.7L23 12l-2.45 2.8l.35 3.7l-3.6.8l-1.9 3.2l-3.4-1.45zm2.35-6.95L16.6 9.9l-1.4-1.45l-4.25 4.25l-2.15-2.1L7.4 12z"/>`, width: 24, height: 24 },
    mode: 'canvas',
    pixels: 'ink',
  },
  // The raw upstream Material Symbols Rounded file: `viewBox="0 -960 960 960"` has a negative origin, and `<path d="M433-80q-27 0-46.5-18T363-142...` has no fill so it paints default black.
  {
    id: 'material-symbols-settings-rounded-raw',
    why: 'The raw upstream Material Symbols Rounded file: `viewBox="0 -960 960 960"` has a negative origin, and `<path d="M433-80q-27 0-46.5-18T363-142...` has no fill so it paints default black.',
    icon: MATERIAL_SYMBOLS_RAW_SETTINGS,
    mode: 'canvas',
    pixels: 'colors',
  },
  // Phosphor duotone: a washed heart `<path ... opacity=".2"/>` under the solid heart, both inheriting `<g fill="currentColor">`.
  {
    id: 'ph-heart-duotone',
    why: 'Phosphor duotone: a washed heart `<path ... opacity=".2"/>` under the solid heart, both inheriting `<g fill="currentColor">`.',
    icon: { body: `<g fill="currentColor"><path d="M232 102c0 66-104 122-104 122S24 168 24 102a54 54 0 0 1 54-54c22.59 0 41.94 12.31 50 32c8.06-19.69 27.41-32 50-32a54 54 0 0 1 54 54" opacity=".2"/><path d="M178 40c-20.65 0-38.73 8.88-50 23.89C116.73 48.88 98.65 40 78 40a62.07 62.07 0 0 0-62 62c0 70 103.79 126.66 108.21 129a8 8 0 0 0 7.58 0C136.21 228.66 240 172 240 102a62.07 62.07 0 0 0-62-62m-50 174.8c-18.26-10.64-96-59.11-96-112.8a46.06 46.06 0 0 1 46-46c19.45 0 35.78 10.36 42.6 27a8 8 0 0 0 14.8 0c6.82-16.67 23.15-27 42.6-27a46.06 46.06 0 0 1 46 46c0 53.61-77.76 102.15-96 112.8"/></g>`, width: 256, height: 256 },
    mode: 'canvas',
    pixels: 'ink',
  },
  // Simple Icons GitHub: one long brand path with a dense run of relative curves (`c0 5.303 3.438 9.8 8.205 11.385c.6.113.82-.258.82-.577`).
  {
    id: 'simple-icons-github',
    why: 'Simple Icons GitHub: one long brand path with a dense run of relative curves (`c0 5.303 3.438 9.8 8.205 11.385c.6.113.82-.258.82-.577`).',
    icon: { body: `<path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12c0 5.303 3.438 9.8 8.205 11.385c.6.113.82-.258.82-.577c0-.285-.01-1.04-.015-2.04c-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729c1.205.084 1.838 1.236 1.838 1.236c1.07 1.835 2.809 1.305 3.495.998c.108-.776.417-1.305.76-1.605c-2.665-.3-5.466-1.332-5.466-5.93c0-1.31.465-2.38 1.235-3.22c-.135-.303-.54-1.523.105-3.176c0 0 1.005-.322 3.3 1.23c.96-.267 1.98-.399 3-.405c1.02.006 2.04.138 3 .405c2.28-1.552 3.285-1.23 3.285-1.23c.645 1.653.24 2.873.12 3.176c.765.84 1.23 1.91 1.23 3.22c0 4.61-2.805 5.625-5.475 5.92c.42.36.81 1.096.81 2.22c0 1.606-.015 2.896-.015 3.286c0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>`, width: 24, height: 24 },
    mode: 'canvas',
    pixels: 'ink',
  },
  // Tabler outline with nested paths: a stroked group `<g fill="none" stroke="currentColor" ...>` holding three `<path>`s, the last overriding with `fill="currentColor"` inside the stroke.
  {
    id: 'tabler-accessible',
    why: 'Tabler outline with nested paths: a stroked group `<g fill="none" stroke="currentColor" ...>` holding three `<path>`s, the last overriding with `fill="currentColor"` inside the stroke.',
    icon: { body: `<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0"/><path d="m10 16.5l2-3l2 3m-2-3v-2l3-1m-6 0l3 1"/><path fill="currentColor" d="M11.5 7.5a.5.5 0 1 0 1 0a.5.5 0 1 0-1 0"/></g>`, width: 24, height: 24 },
    mode: 'canvas',
    pixels: 'ink',
  },
  // Carbon home: a filled icon whose zero-height cutouts live inside one complex path (`ZM18 26h-4v-8h4Zm2 0v-8a2 2 0 0 0-2-2h-4`).
  {
    id: 'carbon-home',
    why: 'Carbon home: a filled icon whose zero-height cutouts live inside one complex path (`ZM18 26h-4v-8h4Zm2 0v-8a2 2 0 0 0-2-2h-4`).',
    icon: { body: `<path fill="currentColor" d="M16.612 2.214a1.01 1.01 0 0 0-1.242 0L1 13.419l1.243 1.572L4 13.621V26a2.004 2.004 0 0 0 2 2h20a2.004 2.004 0 0 0 2-2V13.63L29.757 15L31 13.428ZM18 26h-4v-8h4Zm2 0v-8a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v8H6V12.062l10-7.79l10 7.8V26Z"/>`, width: 32, height: 32 },
    mode: 'canvas',
    pixels: 'ink',
  },
  // Bootstrap Icons circle: two subpaths wound opposite for its ring hole (`M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16`); in bi@1.2.7 the fill-rule is omitted, so the hole relies on winding.
  {
    id: 'bi-circle',
    why: 'Bootstrap Icons circle: two subpaths wound opposite for its ring hole (`M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16`); in bi@1.2.7 the fill-rule is omitted, so the hole relies on winding.',
    icon: { body: `<path fill="currentColor" d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/>`, width: 16, height: 16 },
    mode: 'canvas',
    pixels: 'ink',
  },
  // Bootstrap Icons GitHub: a 16-unit brand mark with nested curls and rounded counter-shapes in one path (`C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59`).
  {
    id: 'bi-github',
    why: 'Bootstrap Icons GitHub: a 16-unit brand mark with nested curls and rounded counter-shapes in one path (`C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59`).',
    icon: { body: `<path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59c.4.07.55-.17.55-.38c0-.19-.01-.82-.01-1.49c-2.01.37-2.53-.49-2.69-.94c-.09-.23-.48-.94-.82-1.13c-.28-.15-.68-.52-.01-.53c.63-.01 1.08.58 1.23.82c.72 1.21 1.87.87 2.33.66c.07-.52.28-.87.51-1.07c-1.78-.2-3.64-.89-3.64-3.95c0-.87.31-1.59.82-2.15c-.08-.2-.36-1.02.08-2.12c0 0 .67-.21 2.2.82c.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82c.44 1.1.16 1.92.08 2.12c.51.56.82 1.27.82 2.15c0 3.07-1.87 3.75-3.65 3.95c.29.25.54.73.54 1.48c0 1.07-.01 1.93-.01 2.2c0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8"/>`, width: 16, height: 16 },
    mode: 'canvas',
    pixels: 'ink',
  },
  // Bootstrap Icons activity: an explicit `fill-rule="evenodd"` path whose small holes depend on it (`fill-rule="evenodd" d="M6 2a.5.5 0 0 1 .47.33L10 12.036`).
  {
    id: 'bi-activity',
    why: 'Bootstrap Icons activity: an explicit `fill-rule="evenodd"` path whose small holes depend on it (`fill-rule="evenodd" d="M6 2a.5.5 0 0 1 .47.33L10 12.036`).',
    icon: { body: `<path fill="currentColor" fill-rule="evenodd" d="M6 2a.5.5 0 0 1 .47.33L10 12.036l1.53-4.208A.5.5 0 0 1 12 7.5h3.5a.5.5 0 0 1 0 1h-3.15l-1.88 5.17a.5.5 0 0 1-.94 0L6 3.964L4.47 8.171A.5.5 0 0 1 4 8.5H.5a.5.5 0 0 1 0-1h3.15l1.88-5.17A.5.5 0 0 1 6 2"/>`, width: 16, height: 16 },
    mode: 'canvas',
    pixels: 'ink',
  },
  // Remix line icon: a single filled path with several subpaths (`M12.005 13.003a3 3 0 0 1 2.08 5.162l-1.91 1.837h2.83v2h-6`); ri@1.2.10 has no icon with a `<g>` element.
  {
    id: 'ri-24-hours-line',
    why: 'Remix line icon: a single filled path with several subpaths (`M12.005 13.003a3 3 0 0 1 2.08 5.162l-1.91 1.837h2.83v2h-6`); ri@1.2.10 has no icon with a `<g>` element.',
    icon: { body: `<path fill="currentColor" d="M12.005 13.003a3 3 0 0 1 2.08 5.162l-1.91 1.837h2.83v2h-6l-.001-1.724l3.694-3.555a1 1 0 1 0-1.693-.72h-2a3 3 0 0 1 3-3m6 0v4h2v-4h2v9h-2v-3h-4v-6zm-14-1a7.99 7.99 0 0 0 3 6.246v2.416a10 10 0 0 1-5-8.662zm8-10c5.185 0 9.449 3.946 9.95 9h-2.012a8.001 8.001 0 0 0-14.554-3.5h2.616v2h-6v-6h2v2.499a9.99 9.99 0 0 1 8-4"/>`, width: 24, height: 24 },
    mode: 'canvas',
    pixels: 'ink',
  },
  // Heroicons solid heart: one filled path with long chains of cubic and quadratic commands (`F4.688 15.36 2.25 12.174 2.25 8.25C2.25 5.322 4.714 3 7.688 3`).
  {
    id: 'heroicons-heart-solid',
    why: 'Heroicons solid heart: one filled path with long chains of cubic and quadratic commands (`F4.688 15.36 2.25 12.174 2.25 8.25C2.25 5.322 4.714 3 7.688 3`).',
    icon: { body: `<path fill="currentColor" d="m11.645 20.91l-.007-.003l-.022-.012l-.082-.045q-.108-.06-.301-.173a25.2 25.2 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25C2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052A5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25c0 3.925-2.438 7.111-4.739 9.256a25 25 0 0 1-4.244 3.17a15 15 0 0 1-.383.219l-.022.012l-.007.004l-.003.001a.75.75 0 0 1-.704 0z"/>`, width: 24, height: 24 },
    mode: 'canvas',
    pixels: 'ink',
  },
  // Twemoji dango draws a raw `<circle cx="15.869" cy="15.994" r="6.752" fill="#ffd983" transform="rotate(-76.714 15.87 15.994)"/>` among five colored paths.
  {
    id: 'twemoji-dango',
    why: 'Twemoji dango draws a raw `<circle cx="15.869" cy="15.994" r="6.752" fill="#ffd983" transform="rotate(-76.714 15.87 15.994)"/>` among five colored paths.',
    icon: { body: `<path fill="#d99e82" d="M33.875 35.228c-.314 0-.628-.12-.868-.359L2.366 4.227a1.228 1.228 0 0 1 1.736-1.736l30.641 30.641a1.228 1.228 0 0 1-.868 2.096"/><path fill="#fcb1e3" d="M15.254 8.627a6.752 6.752 0 1 1-13.504 0a6.752 6.752 0 0 1 13.504 0"/><circle cx="15.869" cy="15.994" r="6.752" fill="#ffd983" transform="rotate(-76.714 15.87 15.994)"/><path fill="#a6d388" d="M29.987 23.359a6.754 6.754 0 0 1-13.505 0a6.752 6.752 0 0 1 13.505 0"/><path fill="#d99e82" d="M33.875 35.228c-.314 0-.628-.12-.868-.359l-7.52-7.52a1.226 1.226 0 1 1 1.736-1.736l7.52 7.52a1.228 1.228 0 0 1-.868 2.095"/>`, width: 36, height: 36 },
    mode: 'canvas',
    pixels: 'colors',
  },
  // Twemoji alembic mixes circles, ellipses and paths, including `<ellipse cx="34.047" cy="9.982" fill="#aab8c2" rx="1.341" ry=".974" transform="rotate(-74.365 34.047 9.981)"/>`.
  {
    id: 'twemoji-alembic',
    why: 'Twemoji alembic mixes circles, ellipses and paths, including `<ellipse cx="34.047" cy="9.982" fill="#aab8c2" rx="1.341" ry=".974" transform="rotate(-74.365 34.047 9.981)"/>`.',
    icon: { body: `<path fill="#67757f" d="M16 34.375a1 1 0 1 1-2 0V26a1 1 0 1 1 2 0z"/><circle cx="15.41" cy="15.625" r="13.873" fill="#e1e8ed"/><path fill="#50a5e6" d="M3.592 16.139c.232 6.334 5.427 11.402 11.818 11.402s11.586-5.068 11.818-11.402z"/><path fill="#67757f" d="M30 24a2 2 0 0 1-2 2H3a2 2 0 0 1 0-4h25a2 2 0 0 1 2 2"/><path fill="#67757f" d="M2.622 35.207a.999.999 0 1 1-1.883-.673l3.317-9.262a1 1 0 1 1 1.883.673zm25.757 0a1 1 0 0 0 1.882-.673l-3.359-9.345a1 1 0 1 0-1.882.672z"/><path fill="#e1e8ed" d="M19.006 2.266S32.36 6.948 33.778 7.404c3.725 1.199 2.184 5.224-.385 4.582c-5.083-1.271-14.387-4.068-15.415-4.068s1.028-5.652 1.028-5.652"/><path fill="#9aaab4" d="M29 23a1 1 0 0 1-1 1H3a1 1 0 1 1 0-2h25a1 1 0 0 1 1 1"/><ellipse cx="15.41" cy="16.139" fill="#3b94d9" rx="11.818" ry="1.629"/><ellipse cx="34.047" cy="9.982" fill="#aab8c2" rx="1.341" ry=".974" transform="rotate(-74.365 34.047 9.981)"/>`, width: 36, height: 36 },
    mode: 'canvas',
    pixels: 'colors',
  },
  // The one twemoji icon with a redundant namespace inside: `<path xmlns="http://www.w3.org/2000/svg" fill="#90603e" d="M16.5 31c-.64 0-1.28-.24-1.77-.73...`; it draws on the Canvas now.
  {
    id: 'twemoji-leftwards-pushing-hand-medium-dark-skin-tone',
    why: 'The one twemoji icon with a redundant namespace inside: `<path xmlns="http://www.w3.org/2000/svg" fill="#90603e" d="M16.5 31c-.64 0-1.28-.24-1.77-.73...`; it draws on the Canvas now.',
    icon: { body: `<path xmlns="http://www.w3.org/2000/svg" fill="#90603e" d="M16.5 31c-.64 0-1.28-.24-1.77-.73C9.28 24.82 6.79 5.49 6.52 3.3C6.35 1.93 7.33.68 8.7.52c1.38-.17 2.62.81 2.78 2.18c.93 7.6 3.59 20.84 6.79 24.04a2.499 2.499 0 0 1-1.77 4.27Z"/><path fill="#af7e57" d="m28.9 25.33l-8.75 1.15c-2.15.51-3.94-1.06-5.01-2.8l-.17-.38c-1.3-2.86-2.22-5.87-2.73-8.97L10.32 2.64a2.392 2.392 0 0 0-4.77.31l.22 12.21c0 .07-.02.14-.05.21c-.78 1.3-1.35 3.72.04 7.88c-.15.77-.44 1.48-.92 2.69c-1.28 4.82 2.35 9.55 7.34 9.55h16.51a2.76 2.76 0 0 0 2.76-2.76v-5.16c0-1.35-1.19-2.4-2.54-2.22Z"/><path xmlns="http://www.w3.org/2000/svg" fill="#90603e" d="M12.21 26.47c-.77-1.68-1.11-3.93-1.47-5.82c-.22-1.26-.42-2.55-.6-3.81c-.05-1.6-1.43-2.97-3.04-2.74c-.47.01-.92.11-1.35.26l.02.86c1.24-.57 2.76-.43 3.19 1.06c.44 3.71.43 7.3 1.67 10.9c.47 1.09 2.09.36 1.59-.71ZM26.55 34H13.33c-1.55 0-3.09-.15-4.61-.46l-2.04-.41a7.56 7.56 0 0 0 5.49 2.35h16.51c1.25 0 2.3-.84 2.64-1.98c-1.57.32-3.16.5-4.76.5Z"/>`, width: 36, height: 36 },
    mode: 'canvas',
    pixels: 'colors',
  },
  // Emojione face with translucent rotated ellipses: `<g fill="#ff717f"><ellipse cx="52.5" cy="31.3" opacity=".8" rx="6.5" ry="9" transform="rotate(-65.001 52.5 31.313)"/>`.
  {
    id: 'emojione-persevering-face',
    why: 'Emojione face with translucent rotated ellipses: `<g fill="#ff717f"><ellipse cx="52.5" cy="31.3" opacity=".8" rx="6.5" ry="9" transform="rotate(-65.001 52.5 31.313)"/>`.',
    icon: { body: `<circle cx="32" cy="32" r="30" fill="#ffdd67"/><g fill="#ff717f"><ellipse cx="52.5" cy="31.3" opacity=".8" rx="6.5" ry="9" transform="rotate(-65.001 52.5 31.313)"/><ellipse cx="11.5" cy="31.3" opacity=".8" rx="9" ry="6.5" transform="rotate(-25.001 11.5 31.311)"/></g><path fill="#664e27" d="M19.4 42.2c8.1-5.7 17.1-5.6 25.2 0c1 .7 1.8-.5 1.2-1.6c-2.5-4-7.4-7.7-13.8-7.7s-11.3 3.6-13.8 7.7c-.6 1.1.2 2.3 1.2 1.6m32.3-27.1c.6.3.3 1-.2 1.1c-2.7.4-5.5.9-8.3 2.4c4 .7 7.2 2.7 9 4.8c.4.5-.1 1.1-.5 1c-4.8-1.7-9.7-2.7-15.8-2c-.5 0-.9-.2-.8-.7c1.6-7.3 10.9-10 16.6-6.6m-39.4 0c-.6.3-.3 1 .2 1.1c2.7.4 5.5.9 8.3 2.4c-4 .7-7.2 2.7-9 4.8c-.4.5.1 1.1.5 1c4.8-1.7 9.7-2.7 15.8-2c.5 0 .9-.2.8-.7c-1.6-7.3-10.9-10-16.6-6.6"/>`, width: 64, height: 64 },
    mode: 'canvas',
    pixels: 'colors',
  },
  // Noto blue circle with a translucent white highlight path: `<path fill="#fff" d="M23.93 29.7c4.5-7.1...` `opacity=".3"`.
  {
    id: 'noto-blue-circle',
    why: 'Noto blue circle with a translucent white highlight path: `<path fill="#fff" d="M23.93 29.7c4.5-7.1...` `opacity=".3"`.',
    icon: { body: `<circle cx="63.93" cy="64" r="60" fill="#0d47a1"/><circle cx="60.03" cy="63.1" r="56.1" fill="#1976d2"/><path fill="#fff" d="M23.93 29.7c4.5-7.1 14.1-13 24.1-14.8c2.5-.4 5-.6 7.1.2c1.6.6 2.9 2.1 2 3.8c-.7 1.4-2.6 2-4.1 2.5a44.64 44.64 0 0 0-23 17.4c-2 3-5 11.3-8.7 9.2c-3.9-2.3-3.1-9.5 2.6-18.3" opacity=".3"/>`, width: 128, height: 128 },
    mode: 'canvas',
    pixels: 'colors',
  },
  // Noto egg of paths, circles and six rotated ellipses: `<ellipse cx="91.66" cy="94.05" fill="#d47858" rx="2.19" ry="2.18" transform="rotate(-67.641 91.663 94.055)"/>`.
  {
    id: 'noto-egg',
    why: 'Noto egg of paths, circles and six rotated ellipses: `<ellipse cx="91.66" cy="94.05" fill="#d47858" rx="2.19" ry="2.18" transform="rotate(-67.641 91.663 94.055)"/>`.',
    icon: { body: `<path fill="#f2a05b" d="M63.43 4.51c31.68-.07 51.67 51.46 43.78 84.12c-6.98 28.92-27.03 34.91-43.08 34.91s-35.54-7.78-43.08-33.79C12.33 59.63 33.87 4.58 63.43 4.51"/><path fill="#fecc88" d="M39.26 29.03c-3.8 6.07-7.63 13.71-8.45 20.08c-1.5 11.73 7.13 13.05 10.14 7.23s6.09-11.71 10.98-19.52c6.76-10.79 17.83-18.02 12.39-22.71s-17.08 2.16-25.06 14.92"/><ellipse cx="91.4" cy="43.58" fill="#d47858" rx="2.02" ry="2.06"/><ellipse cx="91.66" cy="94.05" fill="#d47858" rx="2.19" ry="2.18" transform="rotate(-67.641 91.663 94.055)"/><circle cx="32.91" cy="102.87" r="2.04" fill="#d47858" transform="rotate(-67.641 32.915 102.874)"/><ellipse cx="97.65" cy="62.57" fill="#d47858" rx="3.07" ry="2.7" transform="rotate(-27.393 97.644 62.567)"/><ellipse cx="68.52" cy="89.41" fill="#d47858" rx="3.07" ry="2.7" transform="rotate(-27.393 68.517 89.407)"/><ellipse cx="64.79" cy="104.32" fill="#d47858" rx="3.23" ry="2.7" transform="rotate(-51.427 64.797 104.317)"/><ellipse cx="52.39" cy="107.01" fill="#d47858" rx="3.58" ry="3.46" transform="rotate(-48.356 52.394 107.013)"/>`, width: 128, height: 128 },
    mode: 'canvas',
    pixels: 'colors',
  },
  // The single Canvas icon of fluent-emoji@1.2.7 (1 of 3174): `<g fill="none"><path fill="#89029C" d="M30 7c0 7.73-6.27 14-14 14S2 14.73 2 7z"/>`, no filter or mask.
  {
    id: 'fluent-emoji-tongue',
    why: 'The single Canvas icon of fluent-emoji@1.2.7 (1 of 3174): `<g fill="none"><path fill="#89029C" d="M30 7c0 7.73-6.27 14-14 14S2 14.73 2 7z"/>`, no filter or mask.',
    icon: { body: `<g fill="none"><path fill="#89029C" d="M30 7c0 7.73-6.27 14-14 14S2 14.73 2 7z"/><path fill="#F92F60" d="M19.313 12.063h-6.5c-1.079 0-4.797.593-4.797 2.906v7.969C8.016 25.344 10.063 30 16 30c5.938 0 8-4.656 8-7.062v-7.97c0-2.155-3.156-2.905-4.687-2.905"/></g>`, width: 32, height: 32 },
    mode: 'canvas',
    pixels: 'colors',
  },
  // A canvas icon with a non-zero top: material-icon-theme json sets `top: -960, width: 960, height: 960`, so its `viewBox` is `0 -960 960 960` and its body starts `<path fill="#f9a825" d="M560-160v-80h120q17 0...`.
  {
    id: 'material-icon-theme-json',
    why: 'A canvas icon with a non-zero top: material-icon-theme json sets `top: -960, width: 960, height: 960`, so its `viewBox` is `0 -960 960 960` and its body starts `<path fill="#f9a825" d="M560-160v-80h120q17 0...`.',
    icon: {
      body: `<path fill="#f9a825" d="M560-160v-80h120q17 0 28.5-11.5T720-280v-80q0-38 22-69t58-44v-14q-36-13-58-44t-22-69v-80q0-17-11.5-28.5T680-720H560v-80h120q50 0 85 35t35 85v80q0 17 11.5 28.5T840-560h40v160h-40q-17 0-28.5 11.5T800-360v80q0 50-35 85t-85 35zm-280 0q-50 0-85-35t-35-85v-80q0-17-11.5-28.5T120-400H80v-160h40q17 0 28.5-11.5T160-600v-80q0-50 35-85t85-35h120v80H280q-17 0-28.5 11.5T240-680v80q0 38-22 69t-58 44v14q36 13 58 44t22 69v80q0 17 11.5 28.5T280-240h120v80z"/>`,
      width: 960,
      height: 960,
      top: -960,
    },
    mode: 'canvas',
    pixels: 'colors',
  },
  // A canvas icon off the origin both ways: material-icon-theme lean sets `left: -2, top: -2, width: 4.5, height: 4.5`, its body `<path fill="#448aff" d="m-1.353-1.719l-.366.188l1.97 3.75...`.
  {
    id: 'material-icon-theme-lean',
    why: 'A canvas icon off the origin both ways: material-icon-theme lean sets `left: -2, top: -2, width: 4.5, height: 4.5`, its body `<path fill="#448aff" d="m-1.353-1.719l-.366.188l1.97 3.75...`.',
    icon: {
      body: `<path fill="#448aff" d="m-1.353-1.719l-.366.188l1.97 3.75l1.968-3.75l-.366-.188l-.871 1.66H-.482zM-.313.25H.813L.25 1.375z" color="#000"/>`,
      width: 4.5,
      height: 4.5,
      left: -2,
      top: -2,
    },
    mode: 'canvas',
    pixels: 'colors',
  },
  // A canvas icon with a `paint-order` and no stroke to order: material-icon-theme capacitor has `paint-order="fill markers stroke"` on its only path `<path fill="#4fc3f7" d="m19.081 2.35l-4.795 4.795...`>`, which changes nothing.
  {
    id: 'material-icon-theme-capacitor',
    why: 'Material Icon Theme capacitor has `paint-order="fill markers stroke"` on its only path `<path fill="#4fc3f7" d="m19.081 2.35l-4.795 4.795...``: with no stroke to order, it changes nothing, so the Canvas draws it.',
    icon: { body: `<path fill="#4fc3f7" d="m19.081 2.35l-4.795 4.795L9.62 2.482L7.05 5.05l4.664 4.665l2.57 2.57l4.705 4.705l2.57-2.57l-4.705-4.705l4.795-4.797zM5.052 7.05l-2.57 2.57l4.665 4.664L2.35 19.08l2.57 2.57l4.796-4.796l4.704 4.705l2.57-2.57l-7.274-7.274z" paint-order="fill markers stroke"/>`, width: 24, height: 24 },
    mode: 'canvas',
    pixels: 'colors',
  },
]

/** The real-world icons beyond the Canvas. */
export const trickyRealFallback: readonly TrickyEntry[] = [
  // Noto bald uses `<use xlink:href="#ssvg-id-balda"/>` inside a `<clipPath>` with no `xmlns:xlink` on the root; the canonical SVG declares the namespace so `<Image>` renders it.
  {
    id: 'noto-bald',
    why: 'Noto bald uses `<use xlink:href="#ssvg-id-balda"/>` inside a `<clipPath>` with no `xmlns:xlink` on the root; the canonical SVG declares the namespace so `<Image>` renders it.',
    icon: { body: `<defs><path id="ssvg-id-balda" d="M4 4h120v120H4z"/></defs><clipPath id="ssvg-id-baldb"><use xlink:href="#ssvg-id-balda"/></clipPath><g clip-path="url(#ssvg-id-baldb)"><path d="M20.9 112.77c-8.45 0-15.32-7.37-15.32-16.42s6.87-16.42 15.32-16.42h86.2c8.45 0 15.32 7.37 15.32 16.42s-6.87 16.42-15.32 16.42H20.9z" fill="#E59600"/><path d="M107.1 81.51c7.58 0 13.74 6.66 13.74 14.85s-6.17 14.85-13.74 14.85H20.9c-7.58 0-13.74-6.66-13.74-14.85s6.17-14.85 13.74-14.85h86.2m0-3.16H20.9c-9.29 0-16.9 8.1-16.9 18s7.6 18 16.9 18h86.2c9.29 0 16.9-8.1 16.9-18s-7.6-18-16.9-18z" fill="#CC8600"/></g><g clip-path="url(#ssvg-id-baldb)"><linearGradient id="ssvg-id-baldc" x1="64" x2="64" y1="146.44" y2="19.02" gradientUnits="userSpaceOnUse"><stop stop-color="#FFB300" offset="0"/><stop stop-color="#FFB809" offset=".102"/><stop stop-color="#FFC21A" offset=".371"/><stop stop-color="#FFC825" offset=".659"/><stop stop-color="#FFCA28" offset="1"/></linearGradient><path d="M64 147.5c-13.08 0-25.94-6.07-35.26-16.65c-10.49-11.91-16.04-28.39-16.04-47.66c0-43.98 16.78-65.35 51.29-65.35c18.02 0 30.9 5.56 39.36 16.99c8.03 10.83 11.93 26.65 11.93 48.37c0 19.27-5.55 35.75-16.04 47.66c-9.3 10.57-22.16 16.64-35.24 16.64z" fill="url(#ssvg-id-baldc)"/><path d="M64 19.42c17.48 0 29.95 5.35 38.1 16.35c7.71 10.41 11.62 26.36 11.62 47.43c0 18.88-5.41 35-15.64 46.61c-9.02 10.24-21.44 16.12-34.07 16.12s-25.05-5.87-34.07-16.12C19.71 118.19 14.3 102.07 14.3 83.2c0-20.82 3.91-36.69 11.63-47.18c8.19-11.18 20.65-16.6 38.07-16.6m0-3.16c-37.86 0-52.87 25.37-52.87 66.93c0 42.02 26.19 65.88 52.87 65.88s52.87-23.87 52.87-65.88c0-42.24-15.01-66.93-52.87-66.93z" fill="#EDA600"/></g><g clip-path="url(#ssvg-id-baldb)"><defs><path id="ssvg-id-baldd" d="M64 4.03h-.04c-45.43.24-36.12 52.14-36.12 52.14s5.1 8.99 5.1 8.81c-.03-1.41.46-6.89.46-6.89l-2.68-2.92s3.89-25.44 6.79-24.91c4.45.81 26.54 2 26.57 2c7.83 0 14.92-.36 19.37-1.17c2.9-.53 9.64 1.7 10.68 4.45c1.33 3.54 3.13 19.71 3.13 19.71l-2.68 2.83s.49 5.51.46 6.89c0 .18 5.1-8.81 5.1-8.81S109.44 4.27 64 4.03z"/></defs></g><path d="M128 0h-4c-.55 0-1 .45-1 1s.45 1 1 1h4V0zm-12 0h-4c-.55 0-1 .45-1 1s.45 1 1 1h4c.55 0 1-.45 1-1s-.45-1-1-1zm-12 0h-4c-.55 0-1 .45-1 1s.45 1 1 1h4c.55 0 1-.45 1-1s-.45-1-1-1zM92 0h-4c-.55 0-1 .45-1 1s.45 1 1 1h4c.55 0 1-.45 1-1s-.45-1-1-1zM80 0h-4c-.55 0-1 .45-1 1s.45 1 1 1h4c.55 0 1-.45 1-1s-.45-1-1-1zM68 0h-4c-.55 0-1 .45-1 1s.45 1 1 1h4c.55 0 1-.45 1-1s-.45-1-1-1zM56 0h-4c-.55 0-1 .45-1 1s.45 1 1 1h4c.55 0 1-.45 1-1s-.45-1-1-1zM44 0h-4c-.55 0-1 .45-1 1s.45 1 1 1h4c.55 0 1-.45 1-1s-.45-1-1-1zM32 0h-4c-.55 0-1 .45-1 1s.45 1 1 1h4c.55 0 1-.45 1-1s-.45-1-1-1zM20 0h-4c-.55 0-1 .45-1 1s.45 1 1 1h4c.55 0 1-.45 1-1s-.45-1-1-1zM8 0H4c-.55 0-1 .45-1 1s.45 1 1 1h4c.55 0 1-.45 1-1s-.45-1-1-1zM1 3c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1s1-.45 1-1V4c0-.55-.45-1-1-1zm0 12c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1s1-.45 1-1v-4c0-.55-.45-1-1-1zm0 12c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1s1-.45 1-1v-4c0-.55-.45-1-1-1zm0 12c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1s1-.45 1-1v-4c0-.55-.45-1-1-1zm0 12c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1s1-.45 1-1v-4c0-.55-.45-1-1-1zm0 12c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1s1-.45 1-1v-4c0-.55-.45-1-1-1zm0 12c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1s1-.45 1-1v-4c0-.55-.45-1-1-1zm0 12c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1s1-.45 1-1v-4c0-.55-.45-1-1-1zm0 12c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1s1-.45 1-1v-4c0-.55-.45-1-1-1zm0 12c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1s1-.45 1-1v-4c0-.55-.45-1-1-1zm0 12c-.55 0-1 .45-1 1v4h2v-4c0-.55-.45-1-1-1zm11 3H8c-.55 0-1 .45-1 1s.45 1 1 1h4c.55 0 1-.45 1-1s-.45-1-1-1zm12 0h-4c-.55 0-1 .45-1 1s.45 1 1 1h4c.55 0 1-.45 1-1s-.45-1-1-1zm12 0h-4c-.55 0-1 .45-1 1s.45 1 1 1h4c.55 0 1-.45 1-1s-.45-1-1-1zm12 0h-4c-.55 0-1 .45-1 1s.45 1 1 1h4c.55 0 1-.45 1-1s-.45-1-1-1zm12 0h-4c-.55 0-1 .45-1 1s.45 1 1 1h4c.55 0 1-.45 1-1s-.45-1-1-1zm12 0h-4c-.55 0-1 .45-1 1s.45 1 1 1h4c.55 0 1-.45 1-1s-.45-1-1-1zm12 0h-4c-.55 0-1 .45-1 1s.45 1 1 1h4c.55 0 1-.45 1-1s-.45-1-1-1zm12 0h-4c-.55 0-1 .45-1 1s.45 1 1 1h4c.55 0 1-.45 1-1s-.45-1-1-1zm12 0h-4c-.55 0-1 .45-1 1s.45 1 1 1h4c.55 0 1-.45 1-1s-.45-1-1-1zm12 0h-4c-.55 0-1 .45-1 1s.45 1 1 1h4c.55 0 1-.45 1-1s-.45-1-1-1zm7-3c-.55 0-1 .45-1 1v4h2v-4c0-.55-.45-1-1-1zm0-12c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1s1-.45 1-1v-4c0-.55-.45-1-1-1zm0-12c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1s1-.45 1-1v-4c0-.55-.45-1-1-1zm0-12c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1s1-.45 1-1v-4c0-.55-.45-1-1-1zm0-12c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1s1-.45 1-1v-4c0-.55-.45-1-1-1zm0-12c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1s1-.45 1-1v-4c0-.55-.45-1-1-1zm0-12c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1s1-.45 1-1v-4c0-.55-.45-1-1-1zm0-12c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1s1-.45 1-1v-4c0-.55-.45-1-1-1zm0-12c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1s1-.45 1-1v-4c0-.55-.45-1-1-1zm0-12c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1s1-.45 1-1v-4c0-.55-.45-1-1-1zm0-12c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1s1-.45 1-1V4c0-.55-.45-1-1-1z" fill="#000"/>`, width: 128, height: 128 },
    mode: 'image',
    reason: 'unsupported element <defs>',
    monochrome: false,
    pixels: 'colors',
  },
  // Logos deploy uses `<use xlink:href="#ssvg-id-deploya"/>` in a clip path definition; the canonical SVG adds `xmlns:xlink` and `<Image>` shows its colors.
  {
    id: 'logos-deploy',
    why: 'Logos deploy uses `<use xlink:href="#ssvg-id-deploya"/>` in a clip path definition; the canonical SVG adds `xmlns:xlink` and `<Image>` shows its colors.',
    icon: { body: `<defs><path id="ssvg-id-deploya" d="M329.216 66.32l1.184-.437l.413-1.243c5.527-16.595 20.5-27.937 37.532-27.937c13.853 0 26.477 7.492 33.702 19.584l.523.873l.941.294c6.335 1.98 11.743 6.41 15.144 12.343l.563.984l1.064.266c9.594 2.408 16.48 11.447 16.48 21.942c0 12.705-10.503 24.384-22.154 24.384h-32.531v-23.35h11.735c2.234 0 3.199-1.608 2.159-3.59c0 0-20.686-31.074-24.356-31.074c-3.67 0-24.356 31.074-24.356 31.074c-1.039 1.98-.073 3.59 2.158 3.59h11.534v23.35h-9.326l-22.668.075c-12.156-2.633-18.82-12.288-18.82-23.546c0-12.439 9.828-24.173 19.079-27.582z"/></defs><path d="M10.581 44.157c7.053-8.029 16.028-12.042 26.925-12.042c10.323 0 18.724 4.072 25.204 12.214V1.835H89.72V119.34H62.71v-9.893c-6.939 7.972-15.34 11.985-25.204 12.042c-10.897 0-19.87-3.971-26.925-11.914C3.527 101.635 0 90.666 0 76.673c0-13.647 3.527-24.486 10.581-32.516zM443.728 32.43l19.441 53.937l19.183-53.937h28.73l-38.45 97.205c-3.156 8.315-7.672 14.064-13.55 17.247c-5.878 3.182-13.347 4.888-22.408 5.118c-4.702 0-8.574-.459-11.613-1.377l3.87-24.172c1.892 1.031 4.13 1.577 6.71 1.635c6.365 0 10.236-1.576 11.612-4.73l1.978-4.645l-8.959-22.75c.103-.927.156-1.861.156-2.803c0-7.634-3.378-14.549-8.74-18.995L415.252 32.43h28.476zM124.444 65.376h35.01c-.459-3.497-2.094-6.58-4.903-9.247c-2.81-2.666-7.055-4-12.733-4c-5.391 0-9.49 1.304-12.3 3.914c-2.808 2.61-4.5 5.72-5.074 9.333zM287.828 0h27.098v73.23c-4.907 5.627-8.46 13.137-8.46 20.9c0 7.754 2.93 14.796 8.458 19.574v3.803h-27.097V0h.001zM27.7 74.882c0 6.223 1.764 11.24 5.291 15.054c3.527 3.813 7.987 5.72 13.376 5.72c2.925 0 5.95-.73 9.075-2.193c3.125-1.463 5.548-3.312 7.269-5.548V61.85c-1.778-2.237-4.215-4.057-7.311-5.463c-3.098-1.406-6.108-2.107-9.033-2.107c-5.505 0-9.992 1.878-13.462 5.634c-3.47 3.757-5.205 8.746-5.205 14.97zm190.824 13.032c1.663 2.237 4.043 4.086 7.14 5.547c3.098 1.463 6.108 2.193 9.033 2.193c5.392 0 9.864-1.877 13.418-5.634c3.557-3.756 5.333-8.818 5.333-15.182c0-6.25-1.763-11.24-5.29-14.967c-3.527-3.727-8.014-5.592-13.463-5.592c-2.925 0-5.935.73-9.032 2.193c-3.098 1.463-5.476 3.313-7.14 5.548v25.894h.001zM96.746 74.838c0-12.56 4.23-23.126 12.688-31.698c8.458-8.574 19.254-12.86 32.386-12.86c12.79 0 23.24 4.316 31.355 12.946c8.115 8.631 12.173 20.115 12.173 34.451v6.194h-60.56c1.032 4.129 3.37 7.483 7.01 10.064c3.642 2.58 8.417 3.87 14.324 3.87c3.268 0 6.953-.674 11.053-2.022c4.1-1.347 7.326-3.083 9.676-5.205l11.872 17.806c-4.13 3.614-9.39 6.394-15.786 8.345c-6.395 1.95-13.004 2.925-19.828 2.925c-13.362 0-24.43-4.087-33.205-12.259c-8.772-8.17-13.158-19.023-13.158-32.557zm94.68 75.097V32.43h27.097v9.893c6.596-7.971 14.997-11.985 25.204-12.042c11.067 0 20.058 3.942 26.967 11.828c6.91 7.885 10.365 18.795 10.365 32.731c0 14.109-3.47 25.105-10.41 32.99c-6.938 7.886-15.913 11.828-26.924 11.828c-9.98 0-18.38-4.073-25.204-12.215v42.494h-27.095v-.002z" fill="#030000"/><use fill="#9BC75D" xlink:href="#ssvg-id-deploya"/>`, width: 512, height: 152 },
    mode: 'image',
    reason: 'unsupported element <defs>',
    monochrome: false,
    pixels: 'colors',
  },
  // Logos swift starts with a raw `<linearGradient id="SVGRvl1FbcT" ...><stop offset="0" stop-color="#faae42"/>` and paints its path `fill="url(#SVGRvl1FbcT)"`.
  {
    id: 'logos-swift',
    why: 'Logos swift starts with a raw `<linearGradient id="SVGRvl1FbcT" ...><stop offset="0" stop-color="#faae42"/>` and paints its path `fill="url(#SVGRvl1FbcT)"`.',
    icon: { body: `<linearGradient id="SVGRvl1FbcT" x1="-1845.501" x2="-1797.134" y1="1255.639" y2="981.338" gradientTransform="matrix(-1 0 0 -1 -1693.21 1246.504)" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#faae42"/><stop offset="1" stop-color="#ef3e31"/></linearGradient><path fill="url(#SVGRvl1FbcT)" d="M56.9 0h141.8c6.9 0 13.6 1.1 20.1 3.4c9.4 3.4 17.9 9.4 24.3 17.2c6.5 7.8 10.8 17.4 12.3 27.4c.6 3.7.7 7.4.7 11.1v138.3c0 4.4-.2 8.9-1.1 13.2c-2 9.9-6.7 19.2-13.5 26.7c-6.7 7.5-15.5 13.1-25 16.1c-5.8 1.8-11.8 2.6-17.9 2.6c-2.7 0-142.1 0-144.2-.1c-10.2-.5-20.3-3.8-28.8-9.5c-8.3-5.6-15.1-13.4-19.5-22.4c-3.8-7.7-5.7-16.3-5.7-24.9V56.9C.2 48.4 2 40 5.7 32.4c4.3-9 11-16.9 19.3-22.5C33.5 4.1 43.5.7 53.7.2c1-.2 2.1-.2 3.2-.2"/><linearGradient id="SVGsy7hbzAE" x1="130.612" x2="95.213" y1="4.136" y2="204.893" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#e39f3a"/><stop offset="1" stop-color="#d33929"/></linearGradient><path fill="url(#SVGsy7hbzAE)" d="M216 209.4c-.9-1.4-1.9-2.8-3-4.1c-2.5-3-5.4-5.6-8.6-7.8c-4-2.7-8.7-4.4-13.5-4.6c-3.4-.2-6.8.4-10 1.6c-3.2 1.1-6.3 2.7-9.3 4.3c-3.5 1.8-7 3.6-10.7 5.1c-4.4 1.8-9 3.2-13.7 4.2c-5.9 1.1-11.9 1.5-17.8 1.4c-10.7-.2-21.4-1.8-31.6-4.8c-9-2.7-17.6-6.4-25.7-11.1c-7.1-4.1-13.7-8.8-19.9-14.1c-5.1-4.4-9.8-9.1-14.2-14.1c-3-3.5-5.9-7.2-8.6-11c-1.1-1.5-2.1-3.1-3-4.7L0 121.2V56.7C0 25.4 25.3 0 56.6 0h50.5l37.4 38c84.4 57.4 57.1 120.7 57.1 120.7s24 27 14.4 50.7"/><path fill="#fff" d="M144.7 38c84.4 57.4 57.1 120.7 57.1 120.7s24 27.1 14.3 50.8c0 0-9.9-16.6-26.5-16.6c-16 0-25.4 16.6-57.6 16.6c-71.7 0-105.6-59.9-105.6-59.9C91 192.1 135.1 162 135.1 162c-29.1-16.9-91-97.7-91-97.7c53.9 45.9 77.2 58 77.2 58c-13.9-11.5-52.9-67.7-52.9-67.7c31.2 31.6 93.2 75.7 93.2 75.7C179.2 81.5 144.7 38 144.7 38"/>`, width: 256, height: 256 },
    mode: 'image',
    reason: 'unsupported element <linearGradient>',
    monochrome: false,
    pixels: 'colors',
  },
  // VS Code Icons dbt wraps an orange logo in `<mask id="SVGaqCXichY" width="139" height="32" x="0" y="0" maskUnits="userSpaceOnUse">` and `<g mask="url(#SVGaqCXichY)">`.
  {
    id: 'vscode-icons-file-type-dbt',
    why: 'VS Code Icons dbt wraps an orange logo in `<mask id="SVGaqCXichY" width="139" height="32" x="0" y="0" maskUnits="userSpaceOnUse">` and `<g mask="url(#SVGaqCXichY)">`.',
    icon: { body: `<g fill="none"><mask id="SVGaqCXichY" width="139" height="32" x="0" y="0" maskUnits="userSpaceOnUse"><path fill="#fff" d="M139 0H0v32h139z"/></mask><g mask="url(#SVGaqCXichY)"><path fill="#fe6703" d="M28.805 3.167a3.9 3.9 0 0 1 1.19 2.38c0 .378-.101.634-.332 1.11c-.23.48-3.035 5.336-3.874 6.68a5.1 5.1 0 0 0-.732 2.631c0 .91.256 1.846.732 2.632c.833 1.344 3.644 6.222 3.874 6.711c.23.48.332.71.332 1.089c-.101.912-.502 1.745-1.168 2.354c-.634.656-1.467 1.088-2.353 1.167c-.379 0-.634-.1-1.089-.331c-.454-.23-13.716-7.898-13.716-7.898c.154 1.265.71 2.48 1.621 3.367c.177.177.357.331.555.48c-.154.075-6.7 3.9-7.186 4.13c-.48.23-.71.331-1.11.331c-.913-.101-1.745-.502-2.354-1.167a3.9 3.9 0 0 1-1.19-2.38c.023-.378.133-.757.332-1.088c.23-.48 3.035-5.367 3.874-6.711a5.06 5.06 0 0 0 .732-2.632a5.1 5.1 0 0 0-.732-2.631c-.833-1.389-3.666-6.28-3.874-6.756a2.5 2.5 0 0 1-.332-1.088a3.84 3.84 0 0 1 1.168-2.38A3.9 3.9 0 0 1 5.55 2c.379.022.758.133 1.11.331c.402.177 13.636 7.983 13.636 7.983a5.46 5.46 0 0 0-2.12-3.818c.094-.05 6.666-3.947 7.155-4.155c.331-.202.71-.3 1.11-.332a3.83 3.83 0 0 1 2.354 1.168l.016-.006zM16.47 18.363l1.893-1.9a.653.653 0 0 0 0-.933l-1.893-1.9c-.262-.265-.656-.265-.93 0l-1.893 1.9a.653.653 0 0 0 0 .934l1.892 1.9c.234.233.657.233.931 0"/></g></g>`, width: 32, height: 32 },
    mode: 'image',
    reason: 'unsupported element <mask>',
    monochrome: false,
    pixels: 'colors',
  },
  // Fluent Emoji admission tickets puts `<g filter="url(#iMNztcJ)">` around a gradient-filled ticket; the fallback keeps the filter and gradient in `<Image>`.
  {
    id: 'fluent-emoji-admission-tickets',
    why: 'Fluent Emoji admission tickets puts `<g filter="url(#iMNztcJ)">` around a gradient-filled ticket; the fallback keeps the filter and gradient in `<Image>`.',
    icon: { body: `<g fill="none"><g filter="url(#iMNztcJ)"><path fill="url(#inkzgEb)" d="M29.305 19.4a1.14 1.14 0 1 1 0-2.28h.22c.26 0 .48-.21.48-.48v-1.27a.48.48 0 0 0-.48-.48h-.18c-.63 0-1.17-.49-1.18-1.12c-.01-.64.5-1.16 1.14-1.16h.22c.26 0 .48-.21.48-.48v-1.56c0-.24-.18-.44-.42-.47a3.27 3.27 0 0 1-2.79-2.73a.57.57 0 0 0-.56-.48H5.745c-.28 0-.52.2-.56.48a3.27 3.27 0 0 1-2.77 2.72c-.24.03-.42.23-.42.47v1.57c0 .26.21.48.48.48h.18c.63 0 1.17.49 1.18 1.12c.01.64-.5 1.16-1.14 1.16h-.22a.48.48 0 0 0-.48.48v1.27c0 .26.21.48.48.48h.22a1.14 1.14 0 1 1 0 2.28h-.22a.48.48 0 0 0-.48.48v1.58c0 .24.18.44.42.47c1.42.19 2.55 1.3 2.77 2.71c.04.27.28.47.56.47h20.51c.28 0 .52-.2.56-.47a3.25 3.25 0 0 1 2.76-2.71c.24-.03.42-.23.42-.47v-1.58a.48.48 0 0 0-.48-.48z"/></g><path fill="url(#iaOMMce)" fill-rule="evenodd" d="M6.26 11.98a2.284 2.284 0 0 1 2.285-2.285h14.91a2.285 2.285 0 0 1 2.285 2.285V20a2.284 2.284 0 0 1-2.285 2.285H20.45a.28.28 0 0 1-.21 0h-8.48a.28.28 0 0 1-.21 0H8.545A2.284 2.284 0 0 1 6.26 20zm14.37 9.735h2.825c.952 0 1.715-.771 1.715-1.715v-8.02c0-.944-.763-1.715-1.715-1.715H20.63zm-.57-11.45v11.45h-8.12v-11.45zm-11.515 0h2.825v11.45H8.545A1.714 1.714 0 0 1 6.83 20v-8.02c0-.944.763-1.715 1.715-1.715" clip-rule="evenodd"/><path fill="#C43B66" d="M9.085 12.17c-.51 0-.93.42-.93.93v5.64c0 .51.42.93.93.93s.93-.42.93-.93V13.1c0-.52-.42-.93-.93-.93"/><path fill="#C53C66" d="M23.025 12.17c-.51 0-.93.42-.93.93v5.64c0 .51.42.93.93.93s.93-.42.93-.93V13.1c0-.52-.42-.93-.93-.93"/><path fill="#C43B66" d="M15.995 18.29a1.93 1.93 0 1 0 0-3.86a1.93 1.93 0 0 0 0 3.86"/><defs><linearGradient id="inkzgEb" x1="1.995" x2="30.005" y1="17.375" y2="17.375" gradientUnits="userSpaceOnUse"><stop stop-color="#ED3558"/><stop offset="1" stop-color="#FF51A8"/></linearGradient><linearGradient id="iaOMMce" x1="8.62" x2="24.307" y1="15.313" y2="15.313" gradientUnits="userSpaceOnUse"><stop stop-color="#C43B66"/><stop offset="1" stop-color="#C63C66"/></linearGradient><filter id="iMNztcJ" width="29.01" height="18.72" x="1.495" y="6.39" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feColorMatrix in="SourceAlpha" result="hardAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"/><feOffset dx="-.5"/><feGaussianBlur stdDeviation=".25"/><feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 0.55 0 0 0 0 0.769156 0 0 0 1 0"/><feBlend in2="shape" result="effect1_innerShadow_18_1325"/><feColorMatrix in="SourceAlpha" result="hardAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"/><feOffset dx=".5"/><feGaussianBlur stdDeviation=".25"/><feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic"/><feColorMatrix values="0 0 0 0 0.909804 0 0 0 0 0.403922 0 0 0 0 0.427451 0 0 0 1 0"/><feBlend in2="effect1_innerShadow_18_1325" result="effect2_innerShadow_18_1325"/><feColorMatrix in="SourceAlpha" result="hardAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"/><feOffset dy="-.5"/><feGaussianBlur stdDeviation=".5"/><feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic"/><feColorMatrix values="0 0 0 0 0.811765 0 0 0 0 0.164706 0 0 0 0 0.439216 0 0 0 1 0"/><feBlend in2="effect2_innerShadow_18_1325" result="effect3_innerShadow_18_1325"/></filter></defs></g>`, width: 32, height: 32 },
    mode: 'image',
    reason: 'unsupported attribute "filter" on <g>',
    monochrome: false,
    pixels: 'colors',
  },
  // Heroicons solid arrow-left-circle clips a `<g clip-path="url(#svgIDa)">` to a clipPath that is the whole 20x20 box: `<path fill="#fff" d="M0 0h20v20H0z"/>`; the painted path is `fill="currentColor"`.
  {
    id: 'heroicons-solid-arrow-left-circle',
    why: 'Heroicons solid arrow-left-circle clips a `<g clip-path="url(#svgIDa)">` to a clipPath that is the whole 20x20 box: `<path fill="#fff" d="M0 0h20v20H0z"/>`; the painted path is `fill="currentColor"`.',
    icon: { body: `<g fill="none"><g clip-path="url(#svgIDa)"><path fill="currentColor" fill-rule="evenodd" d="M10 18a8 8 0 1 0 0-16a8 8 0 0 0 0 16Zm3.25-7.25a.75.75 0 0 0 0-1.5H8.66l2.1-1.95a.75.75 0 1 0-1.02-1.1l-3.5 3.25a.75.75 0 0 0 0 1.1l3.5 3.25a.75.75 0 0 0 1.02-1.1l-2.1-1.95h4.59Z" clip-rule="evenodd"/></g><defs><clipPath id="svgIDa"><path fill="#fff" d="M0 0h20v20H0z"/></clipPath></defs></g>`, width: 20, height: 20 },
    mode: 'image',
    reason: 'unsupported attribute "clip-path" on <g>',
    monochrome: true,
    pixels: 'ink',
  },
  // VS Code Icons hunspell sets `paint-order="stroke"` on its stroking group: the order is inherited, and matters at the first path that strokes.
  {
    id: 'vscode-icons-file-type-hunspell',
    why: 'VS Code Icons hunspell sets `paint-order="stroke"` on `<g stroke="#c0ca33" stroke-linejoin="round" stroke-width="2.07">`: the stroke would go under the fill, which the Canvas cannot order.',
    icon: { body: `<g stroke="#c0ca33" stroke-linejoin="round" stroke-width="2.07" paint-order="stroke"><path fill="#e2e2e2" d="M23.78 3.04v19.7L5.1 27.92V8.22z"/><path fill="#7cb342" d="M26.89 4.07v19.7l-18.67 5.2V9.25z"/><path fill="#7cb342" d="m5.11 8.22l3.11 1.04v19.7l-3.1-1.04z"/></g><path fill="#e2e2e2" d="m18.54 14.79l-2.12.18c-.29.03-.29.03-.3.33l-.06 1.98v.15a.3.3 0 0 1-.22.28a.3.3 0 0 1-.33-.17l-.57-1.11l-.38-.73a.3.3 0 0 0-.38-.18q-.9.22-1.82.42l-.17.04a.3.3 0 0 1-.3-.14a.3.3 0 0 1 .05-.35l.8-.78l.6-.57a.27.27 0 0 0 .07-.38l-.95-1.79l-.05-.1a.3.3 0 0 1 .04-.36a.3.3 0 0 1 .37-.04l1.24.67q.24.1.46.24c.18.12.29.07.42-.08q.64-.7 1.3-1.37l.13-.13a.3.3 0 0 1 .38-.08q.21.11.12.36l-.45 2c-.09.32-.09.31.23.43l1.86.67l.17.07a.3.3 0 0 1 .14.31c0 .1-.1.2-.3.2m5.25 6.57a.3.3 0 0 1-.1.3l-.46.5c-.2.2-.32.2-.54 0l-1.96-1.86l-3.28-3.1c-.24-.22-.24-.33-.02-.57q.2-.2.41-.45c.2-.2.31-.2.52 0q1.14 1.05 2.25 2.12l2.96 2.79a1 1 0 0 1 .21.27M14.71 10.8l.08.54q.03.16-.13.2c-.16.04-.14-.06-.17-.15l-.16-.91q-.03-.16.13-.2c.16-.03.15.06.17.15l.07.42Zm-2.35 3.16l-.96-.02a.13.13 0 0 1-.13-.14a.13.13 0 0 1 .14-.14a8 8 0 0 1 1 0a.13.13 0 0 1 .13.13q0 .14-.18.17m5.08-.98q-.2.05-.25-.04a.13.13 0 0 1 .04-.2q.43-.25.87-.48a.13.13 0 0 1 .2.06a.12.12 0 0 1-.05.17l-.83.5m-3.9 4.55c-.11.04-.22-.07-.19-.17a7 7 0 0 1 .46-.92a.12.12 0 0 1 .18-.05a.12.12 0 0 1 .07.15a6 6 0 0 1-.47.96s-.04.03-.06.04"/>`, width: 32, height: 32 },
    mode: 'image',
    reason: 'unsupported paint-order "stroke" on <path>',
    monochrome: false,
    pixels: 'colors',
  },
  // Emojione grinning face defines its parts by id and draws them with `<use href="#SVGsACfOejb"/>`, `<use href="#SVGsN8niexy"/>` and two more.
  {
    id: 'emojione-grinning-face-with-smiling-eyes',
    why: 'Emojione grinning face defines its parts by id and draws them with `<use href="#SVGsACfOejb"/>`, `<use href="#SVGsN8niexy"/>` and two more.',
    icon: { body: `<path id="SVGsACfOejb" fill="#ffdd67" d="M62 32c0 16.6-13.4 30-30 30S2 48.6 2 32S15.4 2 32 2s30 13.4 30 30"/><path id="SVGsN8niexy" fill="#664e27" d="M49 38c0-.8-.5-1.8-1.8-2.1c-3.5-.7-8.6-1.3-15.2-1.3s-11.7.7-15.2 1.3c-1.3.3-1.8 1.3-1.8 2.1c0 7.3 5.6 14.6 17 14.6S49 45.3 49 38"/><path id="SVGrStEOctK" fill="#664e27" d="M28.5 26.9c-1.9-5.1-4.7-7.7-7.5-7.7s-5.6 2.6-7.5 7.7c-.2.5.8 1.4 1.3.9c1.8-1.9 4-2.7 6.2-2.7s4.4.8 6.2 2.7c.6.5 1.5-.4 1.3-.9"/><path id="SVGgaGDObSz" fill="#664e27" d="M50.4 26.9c-1.9-5.1-4.7-7.7-7.5-7.7s-5.6 2.6-7.5 7.7c-.2.5.8 1.4 1.3.9c1.8-1.9 4-2.7 6.2-2.7c2.3 0 4.4.8 6.2 2.7c.5.5 1.5-.4 1.3-.9"/><path fill="#fff" d="M44.7 38.3c-2.2-.4-6.8-1-12.7-1s-10.5.6-12.7 1c-1.3.2-1.4.7-1.3 1.5c.1.4.1 1 .3 1.6c.1.6.3.9 1.3.8c1.9-.2 23-.2 24.9 0c1 .1 1.1-.2 1.3-.8c.1-.6.2-1.1.3-1.6c0-.8-.1-1.3-1.4-1.5"/><use href="#SVGsACfOejb"/><use href="#SVGsN8niexy"/><use href="#SVGrStEOctK"/><use href="#SVGgaGDObSz"/><path fill="#fff" d="M44.7 38.3c-2.2-.4-6.8-1-12.7-1s-10.5.6-12.7 1c-1.3.2-1.4.7-1.3 1.5c.1.4.1 1 .3 1.6c.1.6.3.8 1.3.8h24.9c1 0 1.1-.2 1.3-.8c.1-.6.2-1.1.3-1.6c0-.8-.1-1.3-1.4-1.5"/>`, width: 64, height: 64 },
    mode: 'image',
    reason: 'unsupported element <use>',
    monochrome: false,
    pixels: 'colors',
  },
  // Noto crazy face wraps its art in `<symbol id="ssvg-id-crazy-facef" viewBox="-64.5 -64.5 129 129">` instead of drawing it directly.
  {
    id: 'noto-crazy-face',
    why: 'Noto crazy face wraps its art in `<symbol id="ssvg-id-crazy-facef" viewBox="-64.5 -64.5 129 129">` instead of drawing it directly.',
    icon: { body: `<symbol id="ssvg-id-crazy-facef" viewBox="-64.5 -64.5 129 129"><g fill="none" stroke="#4285F4" stroke-miterlimit="10"><path d="M-64-64H64V64H-64z"/><path d="M36.95 37.82C27.32 46.32 14.2 51 0 51c-14.27 0-27.39-4.62-36.96-13.01C-47.45 28.79-53 15.65-53 0c0-15.58 5.55-28.69 16.04-37.92C-27.36-46.35-14.24-51 0-51c14.17 0 27.29 4.71 36.95 13.25C47.45-28.45 53-15.4 53 0c0 15.47-5.55 28.55-16.05 37.82z"/><path d="M0 55c-29.59 0-57-19.01-57-55 0-35.8 27.41-55 57-55S57-35.31 57 0c0 35.51-27.41 55-57 55z"/><path d="M0-43c-12.29 0-23.54 3.94-31.68 11.09C-40.39-24.25-45-13.21-45 0c0 29.7 22.6 43 45 43 21.67 0 45-13.46 45-43S21.67-43 0-43z"/><path d="M-.01 51V-51"/><path d="M-16 48.95v-97.88"/><path d="M15.99 48.91v-97.84"/><path d="M53 .08H-53"/></g></symbol><linearGradient id="ssvg-id-crazy-facea" x1="64" x2="64" y1="19.717" y2="107.7" gradientUnits="userSpaceOnUse"><stop stop-color="#FEE133" offset=".5"/><stop stop-color="#FEDE32" offset=".612"/><stop stop-color="#FCD32F" offset=".708"/><stop stop-color="#FAC12B" offset=".797"/><stop stop-color="#F7A924" offset=".883"/><stop stop-color="#F6A323" offset=".9"/></linearGradient><path d="M64 119.89C36.07 119.89 6 102.4 6 64S36.07 8.11 64 8.11c15.48 0 29.81 5.12 40.36 14.43C115.9 32.72 122 47.06 122 64c0 16.86-6.1 31.17-17.64 41.39-10.58 9.35-24.91 14.5-40.36 14.5z" fill="url(#ssvg-id-crazy-facea)"/><path d="M64 10.11c14.99 0 28.86 4.95 39.03 13.93C114.13 33.83 120 47.65 120 64c0 16.27-5.87 30.07-16.97 39.89-10.21 9.03-24.07 14-39.03 14-15.04 0-28.9-4.91-39.04-13.82C13.86 94.32 8 80.46 8 64c0-16.54 5.86-30.42 16.96-40.15C35.07 14.99 48.93 10.11 64 10.11m0-4c-31.15 0-60 20-60 57.89 0 37.68 28.85 57.89 60 57.89s60-20.73 60-57.89c0-37.37-28.85-57.89-60-57.89z" fill="#EB8F00"/><circle cx="45.64" cy="47.98" r="24.5" fill="#fff"/><path d="M45.64 27.48c11.3 0 20.5 9.2 20.5 20.5s-9.2 20.5-20.5 20.5-20.5-9.2-20.5-20.5 9.2-20.5 20.5-20.5m0-4c-13.53 0-24.5 10.97-24.5 24.5s10.97 24.5 24.5 24.5 24.5-10.97 24.5-24.5-10.96-24.5-24.5-24.5z" fill="#EB8F00"/><path d="M45.64 38.93c-4.92 0-8.91 2.92-8.91 9.05s3.99 9.05 8.91 9.05 8.91-2.92 8.91-9.05-3.98-9.05-8.91-9.05z" fill="#242424"/><circle cx="91.23" cy="50.98" r="14.5" fill="#fff"/><path d="M91.23 40.48c5.79 0 10.5 4.71 10.5 10.5s-4.71 10.5-10.5 10.5-10.5-4.71-10.5-10.5 4.71-10.5 10.5-10.5m0-4c-8.01 0-14.5 6.49-14.5 14.5s6.49 14.5 14.5 14.5 14.5-6.49 14.5-14.5-6.49-14.5-14.5-14.5z" fill="#EB8F00"/><path d="M91.23 45.83c-2.8 0-5.07 1.66-5.07 5.16 0 3.49 2.27 5.16 5.07 5.16s5.07-1.66 5.07-5.16-2.27-5.16-5.07-5.16z" fill="#242424"/><path d="M35.47 102.24c-6.6 0-11.98-5.37-11.98-11.98v-.66c0-6.6 5.37-11.98 11.98-11.98h57.06c6.6 0 11.98 5.37 11.98 11.98v.66c0 6.6-5.37 11.98-11.98 11.98H35.47z" fill="#fff"/><path d="M92.53 79.62c5.5 0 9.98 4.48 9.98 9.98v.66c0 5.5-4.48 9.98-9.98 9.98H35.47c-5.5 0-9.98-4.48-9.98-9.98v-.66c0-5.5 4.48-9.98 9.98-9.98h57.06m0-4H35.47c-7.69 0-13.98 6.29-13.98 13.98v.66c0 7.69 6.29 13.98 13.98 13.98h57.06c7.69 0 13.98-6.29 13.98-13.98v-.66c0-7.69-6.29-13.98-13.98-13.98z" fill="#EB8F00"/><defs><path id="ssvg-id-crazy-faceb" d="M93.86 79.67c4.76 0 8.64 4.6 8.64 10.25s-3.87 10.25-8.64 10.25H34.14c-4.76 0-8.64-4.6-8.64-10.25s3.87-10.25 8.64-10.25h59.72"/></defs><clipPath id="ssvg-id-crazy-facec"><use xlink:href="#ssvg-id-crazy-faceb"/></clipPath><path clip-path="url(#ssvg-id-crazy-facec)" fill="none" stroke="#B3B3B0" stroke-miterlimit="10" stroke-width="4.437" d="M16.4 89.93h95.2"/><path clip-path="url(#ssvg-id-crazy-facec)" fill="none" stroke="#B3B3B0" stroke-miterlimit="10" stroke-width="4.437" d="M37.02 74.66v30.53"/><path clip-path="url(#ssvg-id-crazy-facec)" fill="none" stroke="#B3B3B0" stroke-miterlimit="10" stroke-width="4.437" d="M50.76 74.66v30.53"/><path clip-path="url(#ssvg-id-crazy-facec)" fill="none" stroke="#B3B3B0" stroke-miterlimit="10" stroke-width="4.437" d="M64.51 74.66v30.53"/><path clip-path="url(#ssvg-id-crazy-facec)" fill="none" stroke="#B3B3B0" stroke-miterlimit="10" stroke-width="4.437" d="M78.25 74.66v30.53"/><path clip-path="url(#ssvg-id-crazy-facec)" fill="none" stroke="#B3B3B0" stroke-miterlimit="10" stroke-width="4.437" d="M92 74.66v30.53"/>`, width: 128, height: 128 },
    mode: 'image',
    reason: 'unsupported element <symbol>',
    monochrome: false,
    pixels: 'colors',
  },
  // Twemoji black flag puts its pole paths in `<defs>` and repeats them with `<use href="#SVGgW8VvcSW"/>` and `<use href="#SVGe1jSs4bx"/>`.
  {
    id: 'twemoji-black-flag',
    why: 'Twemoji black flag puts its pole paths in `<defs>` and repeats them with `<use href="#SVGgW8VvcSW"/>` and `<use href="#SVGe1jSs4bx"/>`.',
    icon: { body: `<defs><path id="SVGgW8VvcSW" fill="#8899a6" d="M5 36a2 2 0 0 1-2-2V3a2 2 0 0 1 4 0v31a2 2 0 0 1-2 2"/><path id="SVGe1jSs4bx" fill="#aab8c2" d="M5 1a2 2 0 0 0-2 2v31a.5.5 0 0 0 1 0V4.414C4 3.633 4.633 3 5.414 3H7a2 2 0 0 0-2-2"/></defs><use href="#SVGgW8VvcSW"/><use href="#SVGe1jSs4bx"/><use href="#SVGgW8VvcSW"/><use href="#SVGe1jSs4bx"/><path fill="#31373d" d="M32.415 3.09c-1.752-.799-3.615-1.187-5.698-1.187c-2.518 0-5.02.57-7.438 1.122c-2.418.551-4.702 1.072-6.995 1.072c-1.79 0-3.382-.329-4.868-1.006A1 1 0 0 0 6 4v19c0 .392.229.747.585.91c1.752.799 3.616 1.187 5.698 1.187c2.518 0 5.02-.57 7.438-1.122c2.418-.551 4.702-1.071 6.995-1.071c1.79 0 3.383.329 4.868 1.007A1.003 1.003 0 0 0 33 23V4a1 1 0 0 0-.585-.91"/>`, width: 36, height: 36 },
    mode: 'image',
    reason: 'unsupported element <defs>',
    monochrome: false,
    pixels: 'colors',
  },
  // SVG Spinners 180-ring animates a `currentColor` path with `<animateTransform attributeName="transform" type="rotate" ...>`; not `svg-spinners:ring`, which is not in svg-spinners@1.2.4.
  {
    id: 'svg-spinners-180-ring',
    why: 'SVG Spinners 180-ring animates a `currentColor` path with `<animateTransform attributeName="transform" type="rotate" ...>`; not `svg-spinners:ring`, which is not in svg-spinners@1.2.4.',
    icon: { body: `<path fill="currentColor" d="M12,4a8,8,0,0,1,7.89,6.7A1.53,1.53,0,0,0,21.38,12h0a1.5,1.5,0,0,0,1.48-1.75,11,11,0,0,0-21.72,0A1.5,1.5,0,0,0,2.62,12h0a1.53,1.53,0,0,0,1.49-1.3A8,8,0,0,1,12,4Z"><animateTransform attributeName="transform" dur="0.75s" repeatCount="indefinite" type="rotate" values="0 12 12;360 12 12"/></path>`, width: 24, height: 24 },
    mode: 'image',
    reason: 'unsupported element <animateTransform>',
    monochrome: true,
    pixels: 'ink',
  },
  // VS Code Icons slim defines repeated dot patterns with `<pattern id="SVGDrRrkGbH" width="1.13" height="1.14" ... patternUnits="userSpaceOnUse">` and masks.
  {
    id: 'vscode-icons-file-type-slim',
    why: 'VS Code Icons slim defines repeated dot patterns with `<pattern id="SVGDrRrkGbH" width="1.13" height="1.14" ... patternUnits="userSpaceOnUse">` and masks.',
    icon: { body: `<defs><pattern id="SVGDrRrkGbH" width="1.13" height="1.14" x="7.67" y="12.13" fill="#51555a" patternUnits="userSpaceOnUse"><circle r=".3"/><circle cx="1.13" r=".3"/><circle cy="1.14" r=".3"/><circle cx="1.13" cy="1.14" r=".3"/><circle cx=".56" cy=".57" r=".3"/></pattern><pattern id="SVGFCwv3f2v" width="1.13" height="1.14" x="7.67" y="12.13" patternUnits="userSpaceOnUse"><circle r=".3"/><circle cx="1.13" r=".3"/><circle cy="1.14" r=".3"/><circle cx="1.13" cy="1.14" r=".3"/><circle cx=".56" cy=".57" r=".3"/></pattern><mask id="SVGY8fJ7bTz"><use fill="#fff" stroke="#000" stroke-width=".9" href="#SVGuwnFecbr"/></mask><mask id="SVGp2Jecbit"><use fill="#fff" href="#SVGuwnFecbr"/><path fill="url(#SVGFCwv3f2v)" d="M0 0h32v32H0z" mask="url(#SVGY8fJ7bTz)"/></mask><path id="SVGuwnFecbr" d="M6.6 11.16c.67-.03 1.3 0 1.96 0a1.5 1.5 0 0 1 1.35.98a6.8 6.8 0 0 0 3.68 3.58a7 7 0 0 0 4.2.28a6.8 6.8 0 0 0 4.46-3.7a2 2 0 0 1 .7-.93a3.4 3.4 0 0 1 1.74-.22c.5 0 1-.1 1.4.2c.37.32.25.84.2 1.24l-1.76 13.06a2.05 2.05 0 0 1-1.77 1.75h-13a2.04 2.04 0 0 1-2.07-1.76L5.95 12.55a1.5 1.5 0 0 1 .03-1a.8.8 0 0 1 .64-.4"/></defs><path fill="#f9f8f5" d="M15 4.85q.5-.1.98-.13v1.1l.2-.1q.07-.47.05-1q.5.05.98.13l-.14.5l.26.06l.1-.5q.46.16.9.37c-.1.2-.3.43-.07.63l.3-.49q.4.28.79.6a10 10 0 0 0-.74.74l.14.2q.4-.37.77-.77c.18.26.47.48.55.8l-.4.2l.12.26l.47-.26l.36.9l-.5.12l.08.26l.5-.14q.06.48.1.98h-1.08l.03.25h1.07l-.12.94l-.5-.12l-.1.25l.5.14q-.16.45-.36.9l-.4-.28l-.2.23l.46.26a9 9 0 0 1-.6.76q-.34-.38-.72-.72l-.23.14l.77.78a4.7 4.7 0 0 1-6.42 0q.37-.4.75-.75l-.2-.2l-.74.75a9 9 0 0 1-.6-.76l.46-.26q-.1-.1-.18-.22l-.42.25q-.2-.43-.36-.9l.5-.12l-.1-.26l-.47.14a9 9 0 0 1-.13-.96h1.07V9.3H11.4l.1-.97q.26.06.5.14l.1-.26l-.52-.13l.36-.9l.47.27l.12-.25l-.44-.23q.28-.4.58-.78q.39.37.75.77l.19-.19a11 11 0 0 0-.76-.75a9 9 0 0 1 .8-.6l.23.44l.24-.13l-.27-.44a8 8 0 0 1 .92-.38l.1.5l.27-.05zm1.13 3.85a.75.75 0 0 0-.7.98a.71.71 0 0 0 1.28.13a.8.8 0 0 0-.08-.91l.8-2.15c.06-.16.2-.48-.1-.43c-.42.78-.78 1.59-1.2 2.38m-.92-4.77a5.57 5.57 0 1 1-3.85 2.58a5.6 5.6 0 0 1 3.85-2.6m.23.47a5 5 0 0 0-2.33.92a5.1 5.1 0 0 0-.78 7.57a5.1 5.1 0 0 0 7.54 0a5.1 5.1 0 0 0-4.43-8.5Zm.47 4.79h.5c.03.2 0 .52-.26.52s-.3-.32-.24-.52"/><use fill="#f9f8f5" href="#SVGuwnFecbr" mask="url(#SVGp2Jecbit)"/><path fill="#171717" d="M15.4 2.3a7.2 7.2 0 0 1 6.4 2.8c.55.65.8 1.5 1.39 2.1a3.2 3.2 0 0 0 2.4 1.2a3.3 3.3 0 0 1 2.6 1.05a3 3 0 0 1 .55 2.3l-1.9 14.3a4.35 4.35 0 0 1-4.4 3.7H9.7a4.36 4.36 0 0 1-4.36-3.63l-1.9-14a3.2 3.2 0 0 1 .45-2.4a3.7 3.7 0 0 1 2.76-1.26A3.3 3.3 0 0 0 9.1 7.1c.5-.55.7-1.25 1.1-1.8a7.2 7.2 0 0 1 5.16-2.96Zm-.2 1.62a5.57 5.57 0 1 0 4.08.94a5.6 5.6 0 0 0-4.1-.94m-8.6 7.23a.8.8 0 0 0-.6.4a1.5 1.5 0 0 0-.05 1q.9 6.5 1.7 13.1a2.04 2.04 0 0 0 2.1 1.77h13a2.05 2.05 0 0 0 1.8-1.76l1.76-13.1c.1-.4.2-.9-.2-1.2c-.38-.34-.92-.22-1.4-.24a3.4 3.4 0 0 0-1.7.2a2 2 0 0 0-.7.95a6.8 6.8 0 0 1-4.5 3.7a7 7 0 0 1-4.2-.27a6.8 6.8 0 0 1-3.7-3.6a1.5 1.5 0 0 0-1.3-1q-1 0-1.97.04Z"/><path fill="#c2c2c2" d="M22.6 30H9.7a4.64 4.64 0 0 1-4.63-3.85l-1.24-9l-.7-5.05a3.4 3.4 0 0 1 .52-2.56A4 4 0 0 1 6.6 8.15h.02A3 3 0 0 0 8.88 6.9a6 6 0 0 0 .6-.93a7 7 0 0 1 .54-.88a7.42 7.42 0 0 1 11.9-.13a7 7 0 0 1 .64 1a5 5 0 0 0 .72 1.08a3 3 0 0 0 2.2 1.12a3.6 3.6 0 0 1 2.84 1.13a3.3 3.3 0 0 1 .58 2.5l-.8 6.02l-1.13 8.29a4.6 4.6 0 0 1-4.44 3.9Zm-12.9-.52h12.7a4.1 4.1 0 0 0 4.13-3.46l1.12-8.3l.8-6a3 3 0 0 0-.46-2.11a3.2 3.2 0 0 0-2.43-.94a3.5 3.5 0 0 1-2.6-1.3a6 6 0 0 1-.8-1.17a6 6 0 0 0-.57-.94h-.01a6.9 6.9 0 0 0-6.18-2.71a7 7 0 0 0-4.93 2.83a7 7 0 0 0-.51.82a6 6 0 0 1-.65 1.01a3.5 3.5 0 0 1-2.65 1.45A3.5 3.5 0 0 0 4.1 9.84a3 3 0 0 0-.42 2.2l.7 5.05l1.24 8.98a4.1 4.1 0 0 0 4.1 3.4Zm-.1-1.83a2.3 2.3 0 0 1-2.22-2L6.15 16.4l-.5-3.8l-.03-.2a1.4 1.4 0 0 1 .08-.95a1 1 0 0 1 .83-.55q.72-.03 1.4-.01h.57a1.75 1.75 0 0 1 1.59 1.15a6.5 6.5 0 0 0 3.53 3.44a6.7 6.7 0 0 0 4.05.27a6.6 6.6 0 0 0 4.29-3.57a2 2 0 0 1 .8-1.04a2.4 2.4 0 0 1 1.4-.26h.83a1.7 1.7 0 0 1 1.2.29a1.4 1.4 0 0 1 .3 1.34l-.02.1l-1.76 13.12a2.3 2.3 0 0 1-2 1.97H9.6Zm-3-16.2a.6.6 0 0 0-.44.3a1 1 0 0 0-.03.63l.03.2l.5 3.8l1.23 9.27a1.8 1.8 0 0 0 1.8 1.54h13a1.8 1.8 0 0 0 1.54-1.52l1.76-13.1v-.1c.08-.43.1-.73-.1-.9a1.3 1.3 0 0 0-.86-.16h-.9a2 2 0 0 0-1.08.18a1.7 1.7 0 0 0-.6.82a7 7 0 0 1-4.65 3.85a7.2 7.2 0 0 1-4.36-.3a7 7 0 0 1-3.8-3.72a1.3 1.3 0 0 0-1.13-.84h-.6a18 18 0 0 0-1.3 0Zm9.45 3.82a6 6 0 0 1-2.63-.63a5.82 5.82 0 0 1 1.7-10.9a5.82 5.82 0 1 1 .93 11.6Zm0-11.1a5 5 0 0 0-.85.07a5.31 5.31 0 1 0 2.5 10.3a5.4 5.4 0 0 0 3.12-2.72a5.3 5.3 0 0 0-4.77-7.64Z"/><path fill="#4f4f4f" d="M15.45 4.37a5.1 5.1 0 0 1 4.43 8.5a5.1 5.1 0 0 1-7.54 0a5.1 5.1 0 0 1 3.1-8.5m-.43.48l.14.5l-.25.06l-.12-.5a8 8 0 0 0-.92.38l.28.44l-.25.1l-.23-.42a9 9 0 0 0-.8.6a11 11 0 0 1 .76.76l-.18.18l-.75-.77l-.6.78l.45.23l-.1.25l-.48-.26l-.36.9l.5.12l-.08.26l-.5-.14l-.1.98l1.07-.01v.26H11.4a9 9 0 0 0 .14.96l.48-.15l.08.26l-.5.14q.17.45.37.9l.42-.27l.18.23l-.46.25a9 9 0 0 0 .6.76l.74-.75l.2.2l-.75.75a4.7 4.7 0 0 0 6.42 0l-.78-.78l.24-.14q.37.35.73.72a9 9 0 0 0 .6-.76l-.47-.25l.18-.23l.4.26l.39-.9l-.5-.13l.08-.24l.5.11l.12-.94h-1.07l-.02-.25h1.08l-.12-.98l-.5.14l-.08-.26l.52-.13l-.36-.9l-.47.27l-.12-.24l.4-.22c-.08-.32-.37-.54-.55-.8l-.77.8l-.15-.22a10 10 0 0 1 .75-.75q-.38-.32-.78-.6l-.3.5c-.26-.2-.02-.43.07-.64q-.45-.2-.9-.37l-.12.5l-.26-.06l.14-.5q-.48-.08-.97-.12v1.03l-.25.07v-1.1q-.5.04-1 .13"/><path fill="#a2a2a2" d="M16.14 8.7c.4-.8.77-1.6 1.2-2.38c.3-.06.15.26.1.42l-.81 2.15a.8.8 0 0 1 .08.91a.71.71 0 0 1-1.26-.14a.75.75 0 0 1 .7-.97m-.27.48c-.05.2-.05.52.23.52s.3-.32.23-.52z"/><path fill="url(#SVGDrRrkGbH)" d="M0 0h32v32H0z" mask="url(#SVGY8fJ7bTz)"/>`, width: 32, height: 32 },
    mode: 'image',
    reason: 'unsupported element <defs>',
    monochrome: false,
    pixels: 'colors',
  },
]
