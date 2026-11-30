import { defineRule, type ESTree } from "@oxlint/plugins";

const COMPONENTS_DIRECTORY_PATTERN = /(?:^|\/)components\//u;
const ENTRY_FILENAME_PATTERN = /(?:^|\/)(?:[^/]+-)?(?:page|route)\.[cm]?[jt]sx?$/u;
const ENTRY_NAME_PATTERN = /^[A-Z]\w*(?:Page|Route)$/u;

function isEntryName(node: ESTree.BindingPattern | ESTree.BindingIdentifier | null): boolean {
  return node?.type === "Identifier" && ENTRY_NAME_PATTERN.test(node.name);
}

/**
 * Keep page and route entry points out of reusable component directories, or,
 * with `routes` naming the router's directory, out of every file outside it.
 */
export const noPagesInComponentsRule = defineRule({
  meta: {
    type: "suggestion",
    docs: {
      description: "Keep page and route implementations out of components/ directories.",
    },
    messages: {
      entryInComponents:
        "Implement pages and routes with the router's route files. Keep components/ for independently reusable UI.",
      entryOutsideRoutes:
        "Implement pages and routes in {{routes}}/. Keep reusable components in components/.",
    },
    schema: [
      {
        type: "object",
        properties: { routes: { type: "string", minLength: 1 } },
        additionalProperties: false,
      },
    ],
  },
  create(context) {
    const filename = context.filename.replaceAll("\\", "/");
    // The schema validates the options.
    const [options] = context.options as [{ routes?: string }?];
    const routes = options?.routes;

    const misplaced =
      routes === undefined
        ? COMPONENTS_DIRECTORY_PATTERN.test(filename)
        : !filename.split("/").slice(0, -1).includes(routes);

    if (!misplaced) {
      return {};
    }

    const messageId = routes === undefined ? "entryInComponents" : "entryOutsideRoutes";
    const data = { routes: routes ?? "" };

    return {
      Program(node) {
        if (ENTRY_FILENAME_PATTERN.test(filename)) {
          context.report({ node, messageId, data });
        }
      },
      FunctionDeclaration(node) {
        if (node.id !== null && isEntryName(node.id)) {
          context.report({ node: node.id, messageId, data });
        }
      },
      VariableDeclarator(node) {
        const isFunction =
          node.init?.type === "ArrowFunctionExpression" || node.init?.type === "FunctionExpression";

        if (isFunction && isEntryName(node.id)) {
          context.report({ node: node.id, messageId, data });
        }
      },
    };
  },
});
