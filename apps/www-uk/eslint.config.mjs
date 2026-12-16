import { defineConfig, globalIgnores } from "eslint/config";
import astro from "eslint-plugin-astro";
import { baseConfig } from "@workspace/eslint-config/base";

export default defineConfig([
  baseConfig,
  astro.configs.recommended,
  globalIgnores([".astro/**", "scripts/**"]),
]);
