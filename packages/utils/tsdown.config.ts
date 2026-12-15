import { defineConfig } from "tsdown";

export default defineConfig({
  entry: {
    index: "src/index.ts",
    common: "src/common/index.ts",
    browser: "src/browser/index.ts",
    map: "src/common/map/index.ts",
    "local-store": "src/common/localStore.ts",
    "tile-cache": "src/common/map/mapbox/TileCache.ts",
  },
  dts: true,
  format: ["esm", "cjs"],
  deps: {
    neverBundle: ["mapbox-gl"],
  },
  outDir: "dist",
  minify: true,
  clean: true,
  target: false,
  treeshake: true,
});
