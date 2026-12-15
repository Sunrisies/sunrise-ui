import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts"],
  dts: true,
  format: ["esm"],
  outDir: "dist",
  minify: true,
  clean: true,
  outExtensions: () => ({ js: ".js", dts: ".d.ts" }),
});
