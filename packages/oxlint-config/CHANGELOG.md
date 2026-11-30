# @tractorbeam/oxlint-config

## 0.13.0

### Minor Changes

- 3d12585: Upgrade Landmines to 0.4.0 and add a `designSystem` preset.

  Landmines now ships as one plugin, so its rules are named `landmines/<rule>` instead of `landmines-structure/<rule>` and `landmines-testing/<rule>`, and the `./landmines-structure` and `./landmines-testing` subpaths are replaced by `./landmines`. Rename the rules in your configuration and in `oxlint-disable` comments.

  The presets turn on Landmines' recommended rules: `core` adds `no-silent-catch`, `react` adds `no-self-container-query`, and `vitest` adds `no-cold-start-in-test`, `no-cold-import-in-test`, `no-elapsed-time-bound`, `no-stale-render-assertion`, `no-styling-class-assertion`, `no-clipboard-read-text`, `no-shared-signal`, `no-imported-mutation`, and `no-project-max-workers`. `no-flake-masking`, `no-unsignaled-poll`, and `strict-msw` now also check test configuration, fixtures, and test helpers, not only test files.

  The `designSystem` preset turns on all 23 of Outtrue's design-system rules. Install `outtrue`, extend `designSystem`, and set `settings["design-system"]` to your primitives folder.

- ccff53f: Resolve more clashes in the presets, so projects don't repeat the same exceptions.

  - `antiSlop` turns off `typescript/no-unnecessary-type-parameters`, which asks for the opposite of anti-slop's rules.
  - `effect()` turns off `strict-void-return`, `ban-types`, `no-empty-interface`, and `require-await`, which misread Effect's and Alchemy's idioms, and in tests, fixtures, and test directories allows the manual `_tag` comparisons and tagged values that `anti-slop-effect` reports.
  - `vitest` allows a test's helpers beside its cases (`unicorn/consistent-function-scoping`), and `playwright` allows `Locator.innerText()` (`unicorn/prefer-dom-node-text-content`).
  - `react` allows TanStack Router's thrown `Redirect` and `NotFoundError` in `typescript/only-throw-error`.
  - `core` quiets false positives: `prefer-nullish-coalescing` ignores strings and boolean coercion, `switch-exhaustiveness-check` treats `default` as exhaustive, `no-useless-undefined` skips arguments, `array-callback-return` allows a bare `return;`, `promise/always-return` skips the last callback, and `promise/no-callback-in-promise` allows `next`.
  - `shadcn` turns off the shared rules shadcn's registry code doesn't follow in `components/ui`, exported as `shadcnRegistryOff` for registry components kept elsewhere.
  - `ui/no-pages-in-components` takes a `routes` option that reports pages and routes in every file outside that directory.

## 0.12.0

### Minor Changes

- 252faf6: Add an `anti-slop-effect` plugin with anti-slop's Effect rules, and enable all seven in the Effect preset: `no-manual-effect-error-tag`, `no-manual-tag-comparison`, `no-manual-tagged-construction`, `no-service-constructor-imports`, and `prefer-effect-match` from anti-slop, and `require-cause-when-narrowing`, which asks an error handler that builds a new error to keep the original as its `cause`, and `throw-in-effect-gen`, which reports a `throw` in an Effect generator, where it becomes a defect instead of a typed failure, from K-Mistele's fork.
- 252faf6: Build the `anti-slop` plugin from `@nkzw/oxlint-config`'s maintained `quality` rules, since anti-slop now recommends `@cloudflare/oxlint-config` instead. The `antiSlop` preset also enables `no-reduce-accumulator-copy`, which reports a `reduce` that copies its accumulator on every step. The plugin keeps `no-runtime-typeof`, `no-shape-in-symbol-names`, and `no-unknown-parameters`, and no longer has anti-slop's `no-module-mocking`, `require-readable-spacing`, or `require-safety-comment-for-type-assertion`, which the preset never enabled.
- 252faf6: Export the Effect preset from the package root again, as functions: `import { effect, effectNativeOff } from "@tractorbeam/oxlint-config"`, then `extends: [core, …, effect()]` and `{ files, rules: effectNativeOff() }` in an override. They read `@effect/tsgo` and `oxlint-plugin-effect` only when called, so a project without Effect still never loads them. The `@tractorbeam/oxlint-config/effect` subpath is gone; to migrate, import both from the package root and call them. `oxlintConfig({ effect })` is unchanged.
- 252faf6: The `vitest` preset enables Landmines' `no-test-doubles` and `no-flake-masking` in test files, which report mocks and stubbed globals, and test retries and raised timeouts, and `no-fixed-sleep`, `no-unsignaled-poll`, and `strict-msw`, which report fixed sleeps, polling without a signal to wait on, and an MSW server that lets unhandled requests through. The `vitest` preset also enables Landmines' `test-file-names`, which asks for `.test.ts`, `.fixture.ts`, and `.test-utils.ts` over names such as `.spec.ts`, `helpers.ts`, or `mocks.ts`, and `core` enables its `package-exports`, which reports a wildcard export such as `"./*": "./src/*.ts"` in `package.json`.
- 252faf6: Enable `unicorn/no-abusive-eslint-disable` in the `core` preset, so a disable comment must name the rules it turns off.
- 252faf6: The `react` preset enables React Doctor's recommended rules and its TanStack Query and Start rules as errors in `**/*.{jsx,tsx}`, leaving out its copies of Oxlint's own React and JSX accessibility rules and `async-await-in-loop`, which `no-await-in-loop` covers. The plugin comes with the package.
- 252faf6: Add a `shadcn` preset with `@shadcn/lint`'s design-system rules, set as Ultracite's are: `no-restyle`, `no-raw-colors`, `no-arbitrary-values`, `no-inline-styles`, `no-unknown-classes`, and `require-static-classes` as errors, with layout classes allowed on components, and `no-restyle`, `no-arbitrary-values`, and `require-static-classes` off in `**/components/ui/**`. Install `@shadcn/lint` to use it.

## 0.11.0

### Minor Changes

- e8270fd: Export the Effect preset from its own subpath, as a constant like the other presets: `import { effect, effectNativeOff } from "@tractorbeam/oxlint-config/effect"`, then `extends: [core, …, effect]` and `{ files, rules: effectNativeOff }` in an override. The package root no longer exports `effect()` or `effectNativeOff()`, so a project without Effect never loads `@effect/tsgo` or `oxlint-plugin-effect`. To migrate, import both from the subpath and drop the call parentheses. `oxlintConfig({ effect })` is unchanged.

## 0.10.0

### Minor Changes

- 669fe0b: Export presets to combine with Oxlint's `extends`: `core`, `antiSlop`, `react` (with the UI rules), `stylistic`, `vitest`, and `effect()`, plus the `options` object that turns on type-aware linting and checking. Each preset brings its own plugins and rules and turns off the rules it clashes with. `playwright` and `effectNativeOff()` are rule sets to spread into an override whose `files` you choose. Set `options`, `plugins: []`, and any `ignorePatterns`, `env`, or `settings` in your own configuration, since `extends` doesn't carry them; the README shows how. `oxlintConfig(...)` still works, built from the presets.

  The presets also take on rules from Tractorbeam's applications, which `oxlintConfig(...)` now enables too:

  - `core` allows `== null`, and `while (true)` in `typescript/no-unnecessary-condition`; asks for one import per module with inline type imports (`import/no-duplicates`, `typescript/consistent-type-imports`) in place of `eslint/no-duplicate-imports`; and turns off `unicorn/number-literal-case`, `eslint/no-useless-return`, and `typescript/consistent-return`, which disagree with Oxfmt and `noImplicitReturns`.
  - `antiSlop` adds `no-array-filter-map`, `no-reflect-apply`, `no-reflect-get`, and `no-unknown-returns`, and turns off `typescript/consistent-indexed-object-style` and `unicorn/prefer-reflect-apply`.
  - `react` adds `ui/jsx-component-names`, `ui/no-module-jsx`, and `ui/no-hook-declarations`, as warnings.
  - `stylistic` allows an empty `case` directly above the next.
  - `effect()` adds `@effect/tsgo`'s `correctness` preset as errors, which brings `effecttsgo/any-unknown-in-error-context` and `effecttsgo/unsafe-effect-type-assertion`, and the `effect-style` plugin's `effect-names`, `no-yield-expression-member`, and `no-array-for-each`, which replaces `unicorn/no-array-for-each`, and in `**/*.test.{ts,tsx}` its `no-focused-effect-tests` and `no-disabled-effect-tests` and `effect/noEffectRunInTests`.
  - `vitest` is new: Vitest's rules in test files, with the rules that misread @effect/vitest or hold a matcher or layout preference off, and `vitest-style/no-in-source-tests` everywhere.

### Patch Changes

- 778ad2e: Update dependencies: depend on `@stylistic/eslint-plugin` 6.0.1, and build the bundled plugins against `@oxlint/plugins` 1.94.

## 0.9.0

### Minor Changes

- dd15aea: Turn off `no-warning-comments`, which the `pedantic` category enabled, so `TODO`, `FIXME`, and similar comments no longer report, even in a configuration that raises `pedantic` to errors.

### Patch Changes

- ef9d52c: Document running the `effect` option's type-aware rules on the Effect-patched tsrs

## 0.8.0

### Minor Changes

- 1c2854c: Turn off `effecttsgo/prefer-effect-array`, `effecttsgo/prefer-effect-record`, and `effecttsgo/prefer-effect-string` in the `effect` option, so native Array, Object, and String methods no longer report. Use `effect/Array`, `effect/Record`, and `effect/String` for what the native methods lack; `effect/String`'s functions take their string last, so replacing each native call with one would turn it into a pipe. The rest of the effect-native preset stays errors.

### Patch Changes

- 01f92a2: Type the returned configuration with the Oxlint types that Vite+ ships (`vite-plus/lint`), so `defineConfig({ lint: oxlintConfig() })` type-checks against the Oxlint version your Vite+ runs, even when another Oxlint version is installed.

## 0.7.0

### Minor Changes

- e53c5d6: Add an opt-in `effect` option that lints the codebase as Effect code. `oxlintConfig({ effect: true })` enables `@effect/tsgo`'s `strict` preset, its `style`, `antipattern`, and `effect-native` presets as errors, so native APIs such as `fetch`, `Date`, `process.env`, and native Array methods report in every file, and oxlint-plugin-effect's convention rules, and relaxes the shared rules that flag Effect's own idioms. `effect: { except: [globs] }` turns the effect-native rules off for code on another platform's terms, such as React, a published SDK's plain-TypeScript API, or tool configuration, while native APIs inside Effect code stay errors there. Turn `antipattern`'s `effecttsgo/strict-effect-provide` off for your application's entry points. Install `@effect/tsgo` 0.64.1 or later and `oxlint-plugin-effect` 0.29.0 or later, now optional peer dependencies, and extend `@tractorbeam/typescript-config/effect` in every tsconfig that covers Effect code, which holds the settings `effecttsgo/schema-class-missing-brand` and `effecttsgo/prefer-namespace-import` read.

## 0.6.0

### Minor Changes

- 247b3cd: Turn off `max-lines` and `max-lines-per-function`, including the defaults the `pedantic` category would otherwise apply, so the shared config no longer limits file or function length.
- 02a296f: Stylistic rules are now on by default: braces on every block (`curly: all`) and blank lines around multiline statements. Upgrade, then repeat `vp check --fix` until it passes, usually three runs: braces on nested blocks are added one level per pass, and the formatter expands one-line `{ return; }` bodies, which the blank-line rule then pads. Without Vite+, alternate `oxlint --fix` and your formatter the same way. Opt out with `oxlintConfig({ stylistic: false })`.

## 0.5.0

### Minor Changes

- 61a6cab: Add an opt-in cyclomatic complexity limit to the shared Oxlint config.
- 1c0d11e: Enable `no-nested-ternary` as an error in the default Oxlint configuration.
- 05ed169: Add an opt-in `playwright: { files }` option that applies Playwright's recommended rules and stricter locator, waiting, and assertion rules to matching test files, and an opt-in `stylistic` option that requires braces on every block and blank lines around multiline statements. Raise the default `max-lines-per-function` warning threshold from 150 to 300 lines.
- 79db427: Warn when page or route implementations live in `components/` directories, and when TanStack Router routes register a component that is not a named `*Route` or `Outlet`.

### Patch Changes

- 3d1f5e6: Update dependencies: build against `@oxlint/plugins` 1.87 and `eslint-plugin-playwright` 2.12.1, and bump `postcss` to 8.5.29.

## 0.4.0

### Minor Changes

- 69bec2d: Add Oxlint UI rules for Button sizing and nested icon classes.

## 0.3.0

### Minor Changes

- de467b7: Build the anti-slop Oxlint plugin from a pinned GitHub dependency and enable all of its rules in the shared preset.

## 0.2.0

### Minor Changes

- e8e34e6: Enable type-aware linting and checking, warn on files over 1,000 lines, and leave Markdown prose unwrapped by default.

## 0.1.0

### Minor Changes

- 97ef5b8: Publish configurable shared Tractorbeam Oxlint rules and plugin presets for Vite+ projects, with React support enabled by default.
