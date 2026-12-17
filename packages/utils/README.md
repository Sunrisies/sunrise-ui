# sunrise-utils

一个使用 TypeScript 构建的浏览器/通用工具函数库，提供日期、格式化、字符串、计时器与地图相关方法，以及浏览器端的 DOM、HTTP、图片处理、文件操作、本地存储等工具。内置文档与测试流程。

## 安装与开发
- 安装依赖（在仓库根目录）：`pnpm install`
- 开发监听：`pnpm --filter sunrise-utils dev`
- TypeScript 编译（源码 + 测试）：`pnpm --filter sunrise-utils tsc`
- 单元测试（Vitest）：`pnpm --filter sunrise-utils test`
- 构建：`pnpm --filter sunrise-utils build`
- 发布到 npm：先更新 `version` 并提交，再执行 `pnpm --filter sunrise-utils push`（`npm publish` 会先运行 `prepublishOnly` 的 tsc/test/build；如需自动 patch 版本可追加 `-- --bump`）
- 覆盖率报告：`pnpm --filter sunrise-utils coverage`
- 文档生成（Typedoc）：`pnpm --filter sunrise-utils typedoc`
- 文档站点（VitePress）：
  - 开发：`pnpm --filter sunrise-utils docs:dev`
  - 构建：`pnpm --filter sunrise-utils docs:build`
  - 预览：`pnpm --filter sunrise-utils docs:preview`

覆盖率报告输出在 `packages/utils/coverage/`。

## 模块结构
- 浏览器模块：`browser/dom`、`browser/http`、`browser/images`、`browser/file`、`browser/storage`
- 通用模块：`common/date`、`common/date-enhanced`、`common/format`、`common/number`、`common/string`、`common/timer`、`common/activity`、`common/validation`、`common/crypto`、`common/object`、`common/array`、`common/env`、`common/localStore`
- 地图相关：`common/map/*`（坐标转换、距离计算、点生成等）及 `common/map/mapbox/TileCache`（IndexedDB 瓦片缓存）

## 按需引入（subpath exports）

根入口 `sunrise-utils` 保留全部导出以兼容旧用法（仍会加载 Dexie）；不需要缓存模块时推荐使用细粒度入口：
```ts
import { formatBytes, formatDate } from "sunrise-utils/common"      // 通用工具（不加载 Dexie）
import { Http, downloadFile } from "sunrise-utils/browser"         // 浏览器工具
import { distanceLngLat } from "sunrise-utils/map"                 // 地图算法
import { useLocalStore } from "sunrise-utils/local-store"          // IndexedDB 缓存（依赖 dexie）
import { useTileCache } from "sunrise-utils/tile-cache"            // 瓦片缓存（依赖 dexie）
```

## 使用示例

### 日期时间处理
```ts
import { getRelativeTime, formatDate } from 'sunrise-utils'

getRelativeTime(new Date(Date.now() - 2 * 60_000)) // "2分钟前"
getRelativeTime(new Date(Date.now() + 60_000), { locale: 'en-US' }) // "in 1 minute"

formatDate(new Date(), 'YYYY-MM-DD HH:mm:ss') // "2023-11-25 14:30:45"
```

### 数据格式化
```ts
import {
  formatBytes,
  formatNumber,
  formatCurrency,
  formatPercent,
  clamp,
  roundTo,
} from 'sunrise-utils'

formatBytes(1024) // "1 KB"
formatBytes(1024, { base: 1024, useIECUnits: true }) // "1 KiB"

formatNumber(1234567) // "1,234,567"
formatNumber(0.12345, { digits: 2, percent: true }) // "12.35%"
formatCurrency(1234.5) // "¥1,234.50"
formatPercent(0.1234, { digits: 2 }) // "12.34%"
clamp(15, 0, 10) // 10
roundTo(1.2345, 2) // 1.23
```

### 字符串处理
```ts
import {
  truncate,
  capitalize,
  camelCase,
  kebabCase,
  snakeCase,
  escapeHtml,
  maskPhone,
  maskEmail,
  genRandStr,
} from 'sunrise-utils'

truncate('这是一个很长的字符串', 6) // "这是一..."
capitalize('hello world') // "Hello world"
camelCase('hello-world') // "helloWorld"
kebabCase('helloWorld') // "hello-world"
snakeCase('helloWorld') // "hello_world"
escapeHtml('<div>Tom & Jerry</div>') // "&lt;div&gt;Tom &amp; Jerry&lt;/div&gt;"
maskPhone('13812345678') // "138****5678"
maskEmail('test@example.com') // "t**t@example.com"
genRandStr(16) // "aB3fG7hJ9kL2mN4"
```

### 对象处理
```ts
import { pick, omit, mergeDeep, getPath, setPath } from 'sunrise-utils'

pick({ a: 1, b: 2, c: 3 }, ['a', 'c']) // { a: 1, c: 3 }
omit({ a: 1, b: 2, c: 3 }, ['b']) // { a: 1, c: 3 }
mergeDeep({ a: 1, b: { c: 2 } }, { b: { d: 3 } }) // { a: 1, b: { c: 2, d: 3 } }
getPath({ a: { b: [1, 2] } }, 'a.b[1]') // 2
setPath({}, 'a.b[0].c', 1) // { a: { b: [{ c: 1 }] } }
```

### 数据验证
```ts
import { isValidEmail, isValidPhone, getPasswordStrength } from 'sunrise-utils'

isValidEmail('user@example.com') // true
isValidEmail('invalid-email') // false

isValidPhone('13812345678') // true
isValidPhone('123456') // false

getPasswordStrength('Password123!') // 4 (强)
getPasswordStrength('123') // 0 (弱)
```

### 文件操作
```ts
import { getFileExtension, formatFileSize, readFileAsDataURL, downloadFile } from 'sunrise-utils'

getFileExtension('document.pdf') // 'pdf'
formatFileSize(123456789) // '117.74 MB'

const fileInput = document.getElementById('file-input') as HTMLInputElement;
const file = fileInput.files?.[0];
if (file) {
  const dataUrl = await readFileAsDataURL(file);
  console.log(dataUrl); // "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQ..."
}

downloadFile('https://example.com/file.pdf', 'document.pdf');
```

### 本地存储
```ts
import { setStorageItem, getStorageItem, StorageManager } from 'sunrise-utils'

// 简单存储
setStorageItem('username', 'john_doe');
setStorageItem('token', 'abc123', 3600000); // 1小时后过期

const username = getStorageItem('username'); // 'john_doe'

// 使用存储管理类
const userStorage = new StorageManager('user');
userStorage.set('preferences', { theme: 'dark' });
const prefs = userStorage.get('preferences'); // { theme: 'dark' }
```

### IndexedDB 缓存（TTL / LRU / 批量）
```ts
import { useLocalStore, useTileCache } from 'sunrise-utils'

const store = useLocalStore({ dbName: 'MyCache', maxEntries: 100 })
await store.setCacheToLocal('key', new Blob(['data']), 60_000) // TTL 60 秒
await store.setMany([
  { key: 'a', value: new Blob(['a']), ttl: 10_000 },
  { key: 'b', value: new Blob(['b']) },
])
const values = await store.getMany(['a', 'b'])
await store.deleteCacheByKey('key')
await store.cleanupExpired()

const tiles = useTileCache({
  dbName: 'TileCacheDB',
  urlTemplate: 'https://example.com/{z}/{x}/{y}.png',
  ttl: 7 * 24 * 60 * 60 * 1000,
  maxEntries: 500,
})
```

### 加密工具
```ts
import { base64Encode, xorEncrypt, generateUUID, generatePasswordHash } from 'sunrise-utils'

base64Encode('Hello, world!') // 'SGVsbG8sIHdvcmxkIQ=='

const encrypted = xorEncrypt('Secret message', 'myKey');
const decrypted = xorDecrypt(encrypted, 'myKey'); // 'Secret message'

generateUUID() // '550e8400-e29b-41d4-a716-446655440000'

const { salt, hash } = await generatePasswordHash('myPassword');
```

### 浏览器工具
```ts
import { preloadAndCacheImage, getContentDimensions } from 'sunrise-utils'

const img = await preloadAndCacheImage('https://example.com/a.png')

const dimensions = getContentDimensions('my-element');
if (!(dimensions instanceof Error)) {
  console.log(`宽度: ${dimensions.width}, 高度: ${dimensions.height}`);
}
```

## 其他
- 发布：在仓库根目录执行 `pnpm --filter sunrise-utils push`（统一使用根目录 `scripts/publish.cjs`）
- 文档部署：`pnpm --filter sunrise-utils docs:push`
- 建议在 Monorepo 中通过 `pnpm --filter sunrise-utils <cmd>` 精准运行