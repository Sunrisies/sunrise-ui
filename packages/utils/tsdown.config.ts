import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts"],
  dts: true,
  format: ["esm", "cjs"],
  deps: {
    neverBundle: ['mapbox-gl']
  },
  outDir: "dist",
  minify: true,
  clean: false,
  target: false,
  treeshake:true
});
