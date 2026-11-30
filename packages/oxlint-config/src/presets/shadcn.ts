import type { DummyRuleMap, OxlintConfig } from "vite-plus/lint";

/**
 * The shared rules that shadcn's registry code doesn't follow, off, for an
 * override whose `files` match components copied in from the registry and
 * kept as it writes them: `{ files: ["src/components/ui/**"], rules:
 * shadcnRegistryOff }`. The `shadcn` preset turns them off in
 * every `components/ui` folder. Components a project writes itself keep them.
 */
export const shadcnRegistryOff = {
  "eslint/complexity": "off",
  "jsx-a11y/click-events-have-key-events": "off",
  "jsx-a11y/prefer-tag-over-role": "off",
  "react/button-has-type": "off",
  "react/function-component-definition": "off",
  "react/hook-use-state": "off",
  "react/no-danger": "off",
  "react-doctor/effect-needs-cleanup": "off",
  "react-doctor/no-locale-format-in-render": "off",
  "react-doctor/no-prop-callback-in-effect": "off",
  "react-doctor/prefer-dynamic-import": "off",
  "react-doctor/rerender-memo-before-early-return": "off",
  "react-doctor/use-lazy-motion": "off",
  "typescript/no-deprecated": "off",
  "typescript/no-unnecessary-condition": "off",
  "typescript/no-unnecessary-type-assertion": "off",
  "typescript/no-unnecessary-type-conversion": "off",
  "typescript/no-unnecessary-type-parameters": "off",
  "typescript/no-unsafe-type-assertion": "off",
  "typescript/prefer-nullish-coalescing": "off",
  "typescript/restrict-template-expressions": "off",
  "ui/no-icon-class-in-button": "off",
  "ui/no-pages-in-components": "off",
} satisfies DummyRuleMap;

/**
 * `@shadcn/lint`'s design-system rules, as Ultracite's `shadcn` preset sets
 * them: every rule an error, and `allow: ["layout"]` so pages may place a
 * component but leave its padding, colors, typography, and shape to its
 * variants. The plugin finds the components and theme from `components.json`.
 *
 * `@shadcn/lint` is an optional peer, as in Ultracite, since it brings a native
 * parser that projects without a design system shouldn't install.
 */
export const shadcn = {
  plugins: [],
  jsPlugins: [{ name: "shadcn", specifier: "@shadcn/lint" }],
  rules: {
    "shadcn/no-arbitrary-values": ["error", { allow: ["layout"] }],
    "shadcn/no-inline-styles": "error",
    "shadcn/no-raw-colors": "error",
    "shadcn/no-restyle": ["error", { allow: ["layout"] }],
    "shadcn/no-unknown-classes": "error",
    "shadcn/require-static-classes": "error",
  },
  overrides: [
    {
      // Components own their appearance: they restyle sibling components,
      // need structural arbitrary values such as `ring-[3px]`, and pass their
      // own variant functions, such as `buttonVariants()`, as class values.
      files: ["**/components/ui/**"],
      rules: {
        ...shadcnRegistryOff,
        "shadcn/no-arbitrary-values": "off",
        "shadcn/no-restyle": "off",
        "shadcn/require-static-classes": "off",
      },
    },
  ],
} satisfies OxlintConfig;
