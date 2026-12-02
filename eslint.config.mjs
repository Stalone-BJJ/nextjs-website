import tseslint from "typescript-eslint";

/** @type {import('eslint').Linter.Config} */
/** @type {import('eslint').Linter.Config} */
export default [
  ...tseslint.configs.recommendedTypeChecked,
  {
    files: ["**/*.ts", "**/*.tsx"],
    languageOptions: {
      parserOptions: { project: "./tsconfig.json" },
    },
    ignores: ["node_modules/**", ".next/**", "out/**", "build/**"],
  },
];
