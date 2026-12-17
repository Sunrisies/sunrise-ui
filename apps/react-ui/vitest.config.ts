import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

const fromHere = (p: string) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: /^sunrise-ui-plus$/, replacement: fromHere("../../packages/ui/src/index.ts") },
      { find: /^sunrise-utils$/, replacement: fromHere("../../packages/utils/src/index.ts") },
      { find: /^@\//, replacement: `${fromHere("../../packages/ui/src")}/` },
    ],
  },
  test: {
    environment: "happy-dom",
  },
});
