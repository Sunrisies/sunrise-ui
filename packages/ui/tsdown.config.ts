import { defineConfig } from "tsdown";
import fs from "node:fs";
import path from "node:path";

// 收集所有组件入口（src/components/<Name>/index.ts|tsx）
function getEntries(): Record<string, string> {
  const componentsDir = "src/components";
  const entries: Record<string, string> = { index: "src/index.ts" };

  for (const item of fs.readdirSync(componentsDir, { withFileTypes: true })) {
    if (!item.isDirectory()) continue;
    const dir = path.join(componentsDir, item.name);
    for (const file of ["index.ts", "index.tsx"]) {
      const entryFile = path.join(dir, file);
      if (fs.existsSync(entryFile)) {
        entries[item.name] = entryFile;
        break;
      }
    }
  }

  return entries;
}

export default defineConfig({
  entry: getEntries(),
  dts: true,
  format: ["esm"],
  outDir: "dist",
  clean: true,
  outExtensions: () => ({ js: ".mjs", dts: ".d.mts" }),
  deps: {
    neverBundle: [/^react(\/.*)?$/, /^react-dom(\/.*)?$/],
  },
});
