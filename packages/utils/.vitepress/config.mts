import { defineConfig } from "vitepress";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const configDir = path.dirname(fileURLToPath(import.meta.url));
const sidebarFile = path.resolve(configDir, "sidebar.json");

/** API 侧边栏由 typedoc-vitepress-plugin 生成到 .vitepress/sidebar.json */
function loadApiSidebar(): unknown[] {
  try {
    if (fs.existsSync(sidebarFile)) {
      return JSON.parse(fs.readFileSync(sidebarFile, "utf-8"));
    }
  } catch (error) {
    console.warn("读取 API 侧边栏配置失败:", error);
  }
  return [];
}

export default defineConfig({
  title: "sunrise-utils",
  description: "TypeScript 编写的浏览器/Node 通用工具函数库",
  lang: "zh-CN",
  cleanUrls: true,
  srcExclude: [
    "README.md",
    "node_modules/**",
    "dist/**",
    "coverage/**",
    "api/**",
    "temp/**",
  ],
  themeConfig: {
    nav: [
      { text: "首页", link: "/" },
      { text: "快速开始", link: "/guide/quick-start" },
      { text: "API 参考", link: "/docs/" },
    ],
    sidebar: {
      "/guide/": [
        {
          text: "指南",
          items: [{ text: "快速开始", link: "/guide/quick-start" }],
        },
      ],
      "/docs/": loadApiSidebar() as never,
    },
    search: {
      provider: "local",
    },
    socialLinks: [
      { icon: "github", link: "https://github.com/Sunrisies/sunrise-ui" },
    ],
    footer: {
      message: "MIT Licensed",
      copyright: "Copyright © sunrise-utils",
    },
  },
});
