import js from "@eslint/js";
import typescript from "@typescript-eslint/eslint-plugin";
import typescriptParser from "@typescript-eslint/parser";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import jsxA11y from "eslint-plugin-jsx-a11y";
import importPlugin from "eslint-plugin-import";
import prettier from "eslint-plugin-prettier";
import prettierConfig from "eslint-config-prettier";

export default [
  js.configs.recommended,
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    languageOptions: {
      parser: typescriptParser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        ecmaFeatures: {
          jsx: true,
        },
      },
      globals: {
        React: "readonly",
        HTMLButtonElement: "readonly",
        HTMLDivElement: "readonly",
        HTMLElement: "readonly",
        HTMLSpanElement: "readonly",
        HTMLParagraphElement: "readonly",
        HTMLInputElement: "readonly",
        HTMLTableElement: "readonly",
        HTMLTableSectionElement: "readonly",
        HTMLTableRowElement: "readonly",
        HTMLTableCellElement: "readonly",
        HTMLTableCaptionElement: "readonly",
        setInterval: "readonly",
        clearInterval: "readonly",
        setTimeout: "readonly",
        clearTimeout: "readonly",
        console: "readonly",
        alert: "readonly",
        Blob: "readonly",
        document: "readonly",
        URL: "readonly",
        window: "readonly",
        localStorage: "readonly",
        Element: "readonly",
        HTMLElement: "readonly",
        KeyboardEvent: "readonly",
        MediaQueryListEvent: "readonly",
        IntersectionObserver: "readonly",
        IntersectionObserverInit: "readonly",
        performance: "readonly",
        process: "readonly",
      },
    },
    plugins: {
      "@typescript-eslint": typescript,
      react: react,
      "react-hooks": reactHooks,
      "jsx-a11y": jsxA11y,
      import: importPlugin,
      prettier: prettier,
    },
    rules: {
      // TypeScript rules
      "@typescript-eslint/no-unused-vars": [
        "error",
        { 
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
        },
      ],
      "@typescript-eslint/no-shadow": ["error"],

      // React rules
      "react/jsx-filename-extension": [1, { extensions: [".ts", ".tsx"] }],
      "react/no-unstable-nested-components": "off",
      "react/jsx-props-no-spreading": "off",
      "react/require-default-props": "off",
      "react/jsx-no-useless-fragment": "off",

      // Import rules
      "import/extensions": "off",
      "import/no-extraneous-dependencies": ["error", { devDependencies: true }],
      "import/prefer-default-export": "off",
      "import/order": [
        "error",
        {
          groups: [["builtin", "external", "internal"]],
          alphabetize: { order: "asc" },
        },
      ],

      // General rules
      "require-await": "error",
      curly: ["error", "all"],
      "no-shadow": "off",
      "no-unused-vars": "off", // Use TypeScript version instead

      // Prettier integration
      "prettier/prettier": "error",
    },
    settings: {
      react: {
        version: "detect",
      },
    },
  },
  prettierConfig,
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "dist/**",
      "build/**",
      "*.config.js",
      "*.config.mjs",
    ],
  },
];
