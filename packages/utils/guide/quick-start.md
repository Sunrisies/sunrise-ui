# 快速开始

## 安装

```bash
npm install sunrise-utils
# 或
pnpm add sunrise-utils
```

## 使用

```ts
import { formatDate, formatBytes, genRandStr } from "sunrise-utils";

formatDate(new Date(), "YYYY-MM-DD HH:mm:ss");
formatBytes(1024); // "1 KB"
genRandStr(16);
```

## 文档命令

在仓库根目录执行：

```bash
pnpm --filter sunrise-utils docs:dev     # 本地开发文档站点
pnpm --filter sunrise-utils typedoc      # 根据源码重新生成 API 文档
pnpm --filter sunrise-utils docs:build   # 构建文档站点
pnpm --filter sunrise-utils docs:preview # 预览构建结果
```

API 文档由 `typedoc` 加载内部插件 `typedoc-vitepress-plugin` 生成到 `docs/` 目录，
侧边栏数据生成到 `.vitepress/sidebar.json`。
