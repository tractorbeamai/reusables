import type { OxlintConfig } from "vite-plus/lint";

/**
 * Outtrue's 23 design-system rules, all as errors: code outside the
 * primitives places them and leaves their look to their props and variants,
 * uses the theme's tokens instead of raw values and palette steps, and
 * imports the libraries the design system wraps only through it.
 *
 * The rules find the primitives folder and the import alias through Oxlint's
 * `settings["design-system"]`, which `extends` doesn't carry, so set them in
 * your own configuration. `outtrue` is an optional peer, as `@shadcn/lint` is
 * for the `shadcn` preset, whose rules these cover: extend one of the two.
 */
export const designSystem = {
  plugins: [],
  jsPlugins: [{ name: "design-system", specifier: "outtrue" }],
  rules: {
    "design-system/classname-passthrough": "error",
    "design-system/closed-variants": "error",
    "design-system/complete-composition": "error",
    "design-system/icon-button-label": "error",
    "design-system/index-in-sync": "error",
    "design-system/known-tokens": "error",
    "design-system/layout-only-classname": "error",
    "design-system/no-boolean-variants": "error",
    "design-system/no-cross-surface-imports": "error",
    "design-system/no-deprecated": "error",
    "design-system/no-duplicate-primitives": "error",
    "design-system/no-important": "error",
    "design-system/no-inline-style": "error",
    "design-system/no-raw-values": "error",
    "design-system/no-reach-in-selectors": "error",
    "design-system/no-rebuilt-primitives": "error",
    "design-system/no-template-classname": "error",
    "design-system/no-theme-overrides": "error",
    "design-system/one-way-imports": "error",
    "design-system/prefer-shorthand": "error",
    "design-system/primitive-naming": "error",
    "design-system/semantic-tokens-only": "error",
    "design-system/wrapped-libraries": "error",
  },
} satisfies OxlintConfig;
