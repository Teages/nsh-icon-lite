# AGENTS.md

Development guide for `nsh-icon-lite` — a pure-TSX, Git-only [nshm](https://nsh.dev/docs/nshm#a-tsx-nshm) exported from `src/index.tsx` via root `nsh.json` (`"nsh": ">=0.11"`).

## Layout

- `nsh.json` — nshm manifest (`name`, `version`, `nsh`, `exports`). Git-only distribution: **do not** add `Cargo.toml`, `ext/`, or a crates.io placeholder crate.
- `src/` — runtime implementation (zero third-party runtime dependencies; `nsh-bundler` does not resolve bare npm imports from installed nshms under `~/.nsh/nshms`):
  - `src/index.tsx` — `<Icon>` component and public exports
  - `src/types.ts` — public prop/input types and internal `VectorIcon` IR
  - `src/svg-parser.ts` — `iconifyToSvg`, `decodeSvgDataUri`, `resolveIcon` (512-entry LRU cache), strict SVG-subset parser, namespace normalization (`xmlns` / `xmlns:xlink`), and `monochromeCurrentColor` detection
  - `src/canvas-renderer.ts` — `drawVectorIcon` (1024-entry `Path2D` cache, `viewBox` / `preserveAspectRatio` mapping, shape/stroke/dash replay)
  - `src/fallback.ts` — deduplicated fallback warnings (`setFallbackWarning` / `isFallbackWarningEnabled` / `resetFallbackWarnings` / `warnFallbackOnce`), `rewriteStrokeWidth`, `toSvgDataUri`
- `playground/` — standalone NSH demo app wired to `..` via `playground/nsh.json` + `playground/nsh.lock`. Keep it interactive and free of test-only clutter.
- `tests/` — standalone NSH test app wired to `..` via `tests/nsh.json` + `tests/nsh.lock`:
  - `tests/App.tsx` — minimal app entry required by `nsh check tests` / `nsh test tests`
  - `tests/helpers.ts` — shared resolve/layout helpers and PNG pixel reader for drawing targets
  - `tests/parser.test.tsx`, `tests/fallback.test.tsx`, `tests/icon.test.tsx`, `tests/playground.test.tsx`
  - `tests/corpus-common.test.tsx` — 55 real common icons across 9 sets (`tests/fixtures/corpus-common.ts`, `tests/fixtures/CorpusApp.tsx`)
  - `tests/corpus-tricky.test.tsx`, `tests/corpus-tricky-real.test.tsx` — synthetic & real-world gnarly icons and pixel checks (`tests/fixtures/corpus-tricky*.ts`, `tests/fixtures/TrickyApp.tsx`, `tests/fixtures/TrickyPixelsApp.tsx`)
- `.github/workflows/ci.yml` — zero-Rust CI (`lint`, `test` playground build + test suite, `nshm` throwaway-app install check).
- `.github/workflows/release.yml` + `.github/release/` (`core.ts`, `core.test.ts`, `update-pr.ts`, `tag-release.ts`) — Draft `release/vX.Y.Z` PR release flow (see Releases below).
- `.gitattributes` — marks all dev-only paths `export-ignore` so `git archive` (used by `nsh add github:Teages/nsh-icon-lite`) exports only `nsh.json`, `LICENSE`, and `src/`.
- `renovate.json` — Renovate config (shared `local>Teages/renovate-config`, grouped `node`/`pnpm` rules).

## Invariants

1. **Zero Rust & zero runtime dependencies**: `src/` may import only `'nsh'` and relative modules. Keep `package.json` free of runtime `dependencies` (dev tooling only).
2. **NSH TSX reactivity**: never destructure `props` in components; read `props.*` inside reactive boundaries (`computed`, `effect`, `draw`, JSX attributes).
3. **Default sizing & migration parity**: keep `DEFAULT_ICON_SIZE = 16` aligned with `native-shell/nsh-icon`. Apply default `w-4 h-4 shrink-0` before `props.class`, and explicit `props.size` as inline style before `props.style`, so `size`, `class`, and `style` all override cleanly.
4. **Canvas renderer correctness**:
   - Apply the `viewBox` clip in **user space** after `setTransform(base)` — never in viewport space (viewport-space clipping blanks or crops non-origin `viewBox`es).
   - Keep `Path2D` and parse caches bounded so dynamic inputs cannot leak memory.
5. **Fallback correctness**:
   - `<Image>` fallback must set `fadeDuration={0}` and `objectFit: 'contain'`.
   - Always normalize missing `xmlns` and `xmlns:xlink` on fallback SVG documents so native XML decoders do not reject `xlink:href`.
   - Strip `<mask>` / `<clipPath>` subtrees before deciding `monochromeCurrentColor`, so masked single-color `currentColor` icons still receive `tintColor: 'currentColor'`.
   - Deduplicate warnings per `(reason, svgHash)` via `warnFallbackOnce`.
6. **Test boundary**: every test in `tests/` must import from `'nsh-icon-lite'` (the real package boundary), never `../src`. Keep fixtures self-contained (offline-testable, no network or npm icon packages required at test time).

## Commands

`package.json` enforces `pnpm 12.26.0` and Node `^26` via `devEngines` — always use `pnpm`, never `npm`.

```sh
pnpm install                   # runs `prepare`: nsh check playground && nsh check tests (needs `nsh` CLI)
pnpm lint                      # ESLint (@antfu/eslint-config) across src, tests, playground, JSON, YAML, and Markdown code blocks, plus `node --test .github/release/*.test.ts`
pnpm fmt                       # ESLint autofix
pnpm check                     # nsh check playground && nsh check tests
pnpm build                     # cd playground && nsh build
pnpm test                      # nsh test tests (headless, ~0.4s)
```

Direct `nsh` commands:

```sh
nsh test tests --target macos --headless   # real Core Graphics rendering + pixel assertions (off-screen)
nsh test tests --filter <pattern>          # run matching tests only
cd playground && nsh run                   # launch playground with hot reload
```

Run only one `nsh` command per app directory (`playground/` or `tests/`) at a time — parallel runs overwrite `.nsh/`.

## Lockfiles & Releases

- `.gitattributes` marks every dev-only path `export-ignore`; `git archive` (used by `nsh add github:Teages/nsh-icon-lite`) exports only `nsh.json`, `LICENSE`, and `src/`. Add any new dev-only top-level path to `.gitattributes` as `export-ignore`.
- Both `playground/` and `tests/` pin `{ "nsh-icon-lite": { "path": ".." } }` in `nsh.json` and `nsh.lock`. If either entry is edited or removed, regenerate it with `nsh add --path ..` inside that directory and commit `nsh.lock`.
- Follow Conventional Commits (`feat:`, `fix:`, `test:`, `docs:`, `refactor:`, `ci:`, `chore:`).
- Releases run from CI (`.github/workflows/release.yml`) — never tag or bump by hand:
  - A push to `main` (or `workflow_dispatch`, with optional `prerelease` / `version` inputs) runs `.github/release/update-pr.ts`, which opens or updates a Draft `release/vX.Y.Z` PR bumping `nsh.json`. Write release notes above the `<!-- release:changelog:start -->` marker on that PR; anything above the marker survives updates and is published.
  - Merging the `release/vX.Y.Z` PR runs `.github/release/tag-release.ts`, which tags `vX.Y.Z` and publishes the GitHub Release from the PR notes + changelog.
- Before merging any change: `pnpm check`, `pnpm build`, `pnpm test`, `nsh test tests --target macos --headless`, and `pnpm lint` must pass.
- `.github/release/*.test.ts` covers the pure release logic (`core.ts`) and runs under both `node --test` and `pnpm lint`.
