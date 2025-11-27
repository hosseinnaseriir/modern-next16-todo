import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import importPlugin from "eslint-plugin-import";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    plugins: {
      import: importPlugin,
    },
    rules: {
      // Prevent duplicate imports from same module
      "no-duplicate-imports": "error",

      // Import sorting order
      "import/order": [
        "error",
        {
          groups: [
            "builtin",      // Node.js built-in modules
            "external",     // npm packages
            "internal",     // @/ aliased imports
            "parent",       // ../ imports
            "sibling",      // ./ imports
            "index",        // index file imports
            "object",       // object imports
            "type",         // type imports
          ],
          pathGroups: [
            // React always first
            {
              pattern: "react",
              group: "builtin",
              position: "before",
            },
            // Next.js after React
            {
              pattern: "next",
              group: "builtin",
              position: "before",
            },
            {
              pattern: "next/**",
              group: "builtin",
              position: "before",
            },
            // Internal @/ aliases
            {
              pattern: "@/**",
              group: "internal",
              position: "before",
            },
          ],
          pathGroupsExcludedImportTypes: ["react", "next"],
          "newlines-between": "never",
          alphabetize: {
            order: "asc",
            caseInsensitive: true,
          },
        },
      ],

      // Ensure imports are at the top
      "import/first": "error",

      // No default export alongside named exports (optional but good)
      "import/no-duplicates": "error",
    },
    settings: {
      "import/resolver": {
        typescript: {
          alwaysTryTypes: true,
        },
      },
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // shadcn auto-generated components
    "src/components/ui/atoms/**",
  ]),
]);

export default eslintConfig;
