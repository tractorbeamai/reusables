---
"@tractorbeam/oxlint-config": minor
---

Upgrade Landmines to 0.4.0 and add a `designSystem` preset.

Landmines now ships as one plugin, so its rules are named `landmines/<rule>` instead of `landmines-structure/<rule>` and `landmines-testing/<rule>`, and the `./landmines-structure` and `./landmines-testing` subpaths are replaced by `./landmines`. Rename the rules in your configuration and in `oxlint-disable` comments.

The presets turn on Landmines' recommended rules: `core` adds `no-silent-catch`, `react` adds `no-self-container-query`, and `vitest` adds `no-cold-start-in-test`, `no-cold-import-in-test`, `no-elapsed-time-bound`, `no-stale-render-assertion`, `no-styling-class-assertion`, `no-clipboard-read-text`, `no-shared-signal`, `no-imported-mutation`, and `no-project-max-workers`. `no-flake-masking`, `no-unsignaled-poll`, and `strict-msw` now also check test configuration, fixtures, and test helpers, not only test files.

The `designSystem` preset turns on all 23 of Outtrue's design-system rules. Install `outtrue`, extend `designSystem`, and set `settings["design-system"]` to your primitives folder.
