import type { OxlintConfig } from "vite-plus/lint";

/**
 * Vitest's rules in test files, with the ones that misread @effect/vitest's
 * testers or hold a matcher or layout preference off, and no in-source tests
 * anywhere.
 */
export const vitest = {
  plugins: [],
  jsPlugins: [
    { name: "vitest-style", specifier: "@tractorbeam/oxlint-config/vitest-style" },
    { name: "landmines", specifier: "@tractorbeam/oxlint-config/landmines" },
  ],
  rules: {
    // Vitest no longer collects `if (import.meta.vitest)` blocks, so a test
    // left in a module never runs.
    "vitest-style/no-in-source-tests": "error",
    // Tests, fixtures, and test helpers end in `.test.ts`, `.fixture.ts`, and
    // `.test-utils.ts`. Landmines' `colocated-tests` stays off: tests may live
    // in a package's own `test/` directory.
    "landmines/test-file-names": "error",
    // Landmines finds these in test, fixture, and test-utils files, test
    // directories, and Vitest and Playwright configuration, wherever they
    // live: no retries or raised timeouts, which hide a flake; no polling a
    // recorder or a clock deadline in place of awaiting an event; no timeout
    // signal or abort controller shared by a file's tests; no mutating an
    // imported module's object; and no `maxWorkers` in a Vitest project,
    // which ignores it.
    "landmines/no-flake-masking": "error",
    "landmines/no-unsignaled-poll": "error",
    "landmines/no-shared-signal": "error",
    "landmines/no-imported-mutation": "error",
    "landmines/no-project-max-workers": "error",
    // An MSW server fails on a request no handler matches.
    "landmines/strict-msw": "error",
  },
  overrides: [
    {
      files: ["**/*.{test,spec}.{ts,tsx,mts,cts,js,jsx,mjs,cjs}"],
      plugins: ["vitest"],
      rules: {
        // A test exercises the real dependency, not a mock of it, and awaits
        // what it waits for rather than sleeping.
        "landmines/no-test-doubles": "error",
        "landmines/no-fixed-sleep": "error",
        // A test's timeout measures the test, not a process, runtime, or
        // module started cold inside it: start or import those in `beforeAll`.
        "landmines/no-cold-start-in-test": "error",
        "landmines/no-cold-import-in-test": "error",
        // Wall-clock bounds fail on a loaded runner; a hook's value read after
        // polling other state is stale; Tailwind classes stand in for the
        // accessible state they encode; and parallel browser tests share one
        // clipboard.
        "landmines/no-elapsed-time-bound": "error",
        "landmines/no-stale-render-assertion": "error",
        "landmines/no-styling-class-assertion": "error",
        "landmines/no-clipboard-read-text": "error",
        // `expect(value, message)` labels the assertion's failure.
        "vitest/valid-expect": ["error", { maxArgs: 2 }],
        // A test's helpers sit beside the cases that use them.
        "unicorn/consistent-function-scoping": "off",
        // Every `expect` inside @effect/vitest's `it.effect` reads as outside a test.
        "vitest/no-standalone-expect": "off",
        // Tests import `it` and `expect` from Vitest rather than use globals.
        "vitest/no-importing-vitest-globals": "off",
        // A test may branch on its case's data, as a table's cases do, so
        // Landmines' `no-conditional-expect` and `no-parameter-branch` stay
        // off too.
        "vitest/no-conditional-expect": "off",
        "vitest/no-conditional-in-test": "off",
        // Hooks and top-level tests are how a file shares setup; a `describe`
        // around every file adds nothing.
        "vitest/no-hooks": "off",
        "vitest/require-hook": "off",
        "vitest/require-top-level-describe": "off",
        // Matcher and layout preferences. prefer-strict-boolean-matchers and
        // prefer-to-be-truthy/-falsy ask for opposite matchers.
        "vitest/consistent-test-it": "off",
        "vitest/max-expects": "off",
        "vitest/no-large-snapshots": "off",
        "vitest/prefer-called-once": "off",
        "vitest/prefer-describe-function-title": "off",
        "vitest/prefer-equality-matcher": "off",
        "vitest/prefer-expect-assertions": "off",
        "vitest/prefer-expect-resolves": "off",
        "vitest/prefer-import-in-mock": "off",
        "vitest/prefer-lowercase-title": "off",
        "vitest/prefer-strict-boolean-matchers": "off",
        "vitest/prefer-to-be-falsy": "off",
        "vitest/prefer-to-be-truthy": "off",
        "vitest/prefer-to-have-length": "off",
      },
    },
  ],
} satisfies OxlintConfig;
