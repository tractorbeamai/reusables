---
"@tractorbeam/oxlint-config": minor
---

Resolve more clashes in the presets, so projects don't repeat the same exceptions.

- `antiSlop` turns off `typescript/no-unnecessary-type-parameters`, which asks for the opposite of anti-slop's rules.
- `effect()` turns off `strict-void-return`, `ban-types`, `no-empty-interface`, and `require-await`, which misread Effect's and Alchemy's idioms, and in tests, fixtures, and test directories allows the manual `_tag` comparisons and tagged values that `anti-slop-effect` reports.
- `vitest` allows a test's helpers beside its cases (`unicorn/consistent-function-scoping`), and `playwright` allows `Locator.innerText()` (`unicorn/prefer-dom-node-text-content`).
- `react` allows TanStack Router's thrown `Redirect` and `NotFoundError` in `typescript/only-throw-error`.
- `core` quiets false positives: `prefer-nullish-coalescing` ignores strings and boolean coercion, `switch-exhaustiveness-check` treats `default` as exhaustive, `no-useless-undefined` skips arguments, `array-callback-return` allows a bare `return;`, `promise/always-return` skips the last callback, and `promise/no-callback-in-promise` allows `next`.
- `shadcn` turns off the shared rules shadcn's registry code doesn't follow in `components/ui`, exported as `shadcnRegistryOff` for registry components kept elsewhere.
- `ui/no-pages-in-components` takes a `routes` option that reports pages and routes in every file outside that directory.
