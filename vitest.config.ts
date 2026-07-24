import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // No tests exist yet — schema/RLS/business logic land in later phases.
    // Without this, `vitest run` (and CI) fails on an empty suite.
    passWithNoTests: true,
  },
});
