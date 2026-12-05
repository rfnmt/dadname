import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["node_modules/**", ".next/**", "brand/**", "Docs/**"] },
  js.configs.recommended,
  tseslint.configs.recommended,
);
