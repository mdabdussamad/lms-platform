// eslint.config.mjs
import nextPlugin from "@next/eslint-plugin-next";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";
import reactHooks from "eslint-plugin-react-hooks";
import pluginJs from "@eslint/js";
import globals from "globals";

export default [
  {
    ignores: ["node_modules/**", ".next/**", "dist/**"],
  },
  {
    files: ["**/*.{ts,tsx,js,jsx}"], 
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
      globals: globals.browser,
      parser: tsParser,  // ✅ Added required parser
    },
    plugins: {
      "@typescript-eslint": tsPlugin,
      "@next/next": nextPlugin,
      "react-hooks": reactHooks, 

       // ✅ React Hooks rules
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      
      // ✅ Your custom rules
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": ["warn"],
      "@next/next/no-img-element": "off",
    },
    rules: {
      ...nextPlugin.configs.recommended.rules,  // ✅ Next.js recommended rules
      ...pluginJs.configs.recommended.rules,    // ✅ JS recommended rules
      "react-hooks/exhaustive-deps": "warn",
      "no-unused-vars": "off",                  // ✅ Disabled (TS handles this)
      "@typescript-eslint/no-unused-vars": ["warn"],
      "@next/next/no-img-element": "off",
    },
    settings: {
      react: { version: "detect" },
      next: { rootDir: "." },
    },
  },
];
