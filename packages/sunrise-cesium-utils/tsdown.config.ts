import { defineConfig } from "tsdown";

export default defineConfig([
  {
    entry: ["src/index.ts"],
    format: ["esm"],
    dts: true,
    outDir: "dist/esm",
    minify: true,
    clean: true,
    outExtensions: () => ({ js: ".js", dts: ".d.ts" }),
  },
  {
    entry: ["src/index.ts"],
    format: ["iife"],
    dts: false,
    outDir: "dist/iife",
    minify: true,
    clean: false,
    globalName: "SunriseCesiumUtils",
    outExtensions: () => ({ js: ".js" }),
    deps: {
      neverBundle: ["cesium"],
      alwaysBundle: [/^sunrise-utils(\/.*)?$/, /^dexie$/],
      onlyBundle: false,
    },
    outputOptions: {
      exports: "named",
      entryFileNames: "index.js",
      globals: {
        cesium: "Cesium",
      },
    },
  },
]);
