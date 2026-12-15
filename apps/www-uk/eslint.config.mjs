import { defineConfig, globalIgnores } from "eslint/config";
import astro from "eslint-plugin-astro";
import { baseConfig } from "@workspace/eslint-config/base";

export default defineConfig([
  baseConfig,
  astro.configs.recommended,
  // The WordPress migration tools (#32) stay out of CI and are deleted with the migration.
  globalIgnores([".astro/**", "scripts/**"]),
]);
