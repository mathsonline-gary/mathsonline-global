import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import prettier from "eslint-config-prettier";

export const baseConfig = defineConfig([
  js.configs.recommended,
  ...tseslint.configs.recommended,
  prettier,
  {
    rules: {
      "no-restricted-imports": [
        "error",
        {
          name: "@workspace/openapi-v2/types",
          message:
            "Import the types from @workspace/api-client, the only importer of the generated types, so a breaking description change fails in one place.",
        },
      ],
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "CallExpression[callee.name='createApiClient']:not(:function *)",
          message:
            "Build the client per request inside a function. A module-level client on the server carries one request's credentials into the next.",
        },
        {
          selector: "Identifier[name=/^(get|query|find)(All)?ByTestId$/]",
          message:
            "Query through the accessibility tree: getByRole, getByLabelText or getByText.",
        },
      ],
    },
  },
  globalIgnores(["dist/**", "node_modules/**"]),
]);

export default baseConfig;
