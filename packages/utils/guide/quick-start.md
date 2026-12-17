# 快速开始

## 安装

```bash
npm install sunrise-utils
# 或
pnpm add sunrise-utils
```

## 使用

```ts
import {
  formatDate,
  formatBytes,
  formatNumber,
  truncate,
  camelCase,
  escapeHtml,
  pick,
  getPath,
  genRandStr,
  useLocalStore,
} from "sunrise-utils";

formatDate(new Date(), "YYYY-MM-DD HH:mm:ss");
formatBytes(1024); // "1 KB"
formatNumber(1234567); // "1,234,567"
truncate("这是一个很长的字符串", 6); // "这是一..."
camelCase("hello-world"); // "helloWorld"
escapeHtml("<div>Tom & Jerry</div>");
pick({ a: 1, b: 2 }, ["a"]); // { a: 1 }
getPath({ a: { b: [1, 2] } }, "a.b[1]"); // 2
genRandStr(16);

// IndexedDB 缓存（支持 TTL / LRU / 批量操作）
const store = useLocalStore({ dbName: "MyCache", maxEntries: 100 });
await store.setCacheToLocal("key", new Blob(["data"]), 60_000);
const values = await store.getMany(["key"]);
await store.cleanupExpired();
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
