# Sunrise UI Monorepo

基于 pnpm Workspaces + Turborepo 的前端多包仓库，包含 React 示例应用、React 组件库、浏览器/Node 通用工具库、Cesium 工具库、文档插件以及两个命令行工具。

## 环境要求

- Node.js ≥ 18（推荐 18/20/22 LTS）
- pnpm ≥ 10（`packageManager: pnpm@10.0.0`）

## 仓库总览

### 应用（apps/）

| 目录 | 包名 | 作用 |
| --- | --- | --- |
| `apps/react-ui` | `react-ui`（private） | 综合演示应用：同时消费本地 `sunrise-ui-plus`、`sunrise-utils`、`sunrise-cesium-utils`（原 `react-ui-plus` 演示应用已合并到此应用） |

### 包（packages/）

| 目录 | 包名 | 作用 | 构建/测试 |
| --- | --- | --- | --- |
| `packages/ui` | `sunrise-ui-plus` | React 19 + TailwindCSS 组件库（Button、Card、Input、Select、Checkbox、Switch、Tabs、Dialog、Toast、Badge、Skeleton、Tooltip、Breadcrumb、Accordion、Table、DataTable、Pagination 等）；支持排序/筛选/行选择等表格能力与按组件子路径导入，构建产出 `dist/styles.css` | tsdown 构建；`type-check`、`lint`；文档在 `docs/` |
| `packages/utils` | `sunrise-utils` | 浏览器/Node 通用工具库：日期、格式化、数字、字符串、数组、对象、校验、加密、HTTP、DOM、文件、存储、IndexedDB 缓存（Dexie，支持 TTL/LRU/批量操作）与地图工具；同时产出 ESM + CJS + 类型声明 | tsdown 构建；Vitest 单元测试；Typedoc/VitePress 文档 |
| `packages/sunrise-cesium-utils` | `sunrise-cesium-utils` | Cesium 工具库（相机、坐标、屏幕、模型、缓存、视角跳转）；`demo/` 为浏览器演示页 | tsdown 构建（ESM + IIFE） |
| `packages/deploy` | `sunrise-deploy` | 交互式自动化部署 CLI：多项目配置、构建、打包、上传、远程解压备份 | tsdown 构建；入口 `src/index.ts` |
| `packages/git-time-machine` | `git-time-machine` | 修改 Git 提交时间的 CLI，支持交互选择最近提交与修改时间 | tsdown 构建；入口 `src/index.ts` |
| `packages/typedoc-vitepress-plugin` | `typedoc-vitepress-plugin` | 将 Typedoc 输出转换为 VitePress 页面/侧边栏/前置数据的内部插件（供 `sunrise-utils` 的文档生成使用） | tsdown 构建；Vitest 测试 |

### 依赖关系

```
apps/react-ui        ──▶ sunrise-ui-plus (workspace)
                     ──▶ sunrise-utils (workspace)
                     ──▶ sunrise-cesium-utils (workspace)

sunrise-utils        ──▶ typedoc-vitepress-plugin (workspace, dev)

sunrise-cesium-utils ──▶ sunrise-utils (peerDependencies)
```

## 根目录文件说明

| 文件/目录 | 作用 |
| --- | --- |
| `.github/workflows/ci.yml` | GitHub Actions CI 配置（lint / typecheck / test / build） |
| `scripts/publish.cjs` | 全仓库统一的 npm 发布脚本（各包通过 `push` 脚本调用） |
| `package.json` | 根脚本：`dev` / `build` / `clean` / `lint` / `test` / `typecheck`，以及共享的 `rimraf`、`turbo` |
| `pnpm-workspace.yaml` | workspace 范围：`packages/*` 与 `apps/*` |
| `pnpm-lock.yaml` | 全仓库统一依赖锁文件（不要在各子包内单独生成 lockfile） |
| `turbo.json` | Turborepo 任务编排：`build`（按依赖顺序构建并缓存 `dist/**`）、`dev`、`lint`、`clean`、`check-types` |
| `tsconfig.json` | 共享 TypeScript 编译选项基类（被 `apps/react-ui`、`packages/ui` 等继承，不包含具体文件） |
| `.gitattributes` | 统一使用 LF 行尾 |
| `.gitignore` | 忽略 `node_modules/`、`dist/`、`.turbo`、`.notes/`、`.zed/` 等 |
| `.vscode/settings.json` | 编辑器个人设置（Codegeex 插件相关） |
| `.notes/` | 本地笔记目录（已被 git 忽略，不参与发布） |

## 常用命令

```bash
pnpm install                 # 安装全部依赖
pnpm dev                     # 并行启动所有包的开发任务（turbo dev）
pnpm typecheck               # 通过 turbo 运行各包 check-types
pnpm build                   # 按依赖拓扑构建全部包
pnpm test                    # 运行各包的 test 脚本
pnpm lint                    # 运行各包的 lint 脚本
pnpm clean                   # 清理构建产物

# 按包执行
pnpm --filter sunrise-utils test
pnpm --filter sunrise-utils tsc
pnpm --filter sunrise-utils build
pnpm --filter sunrise-ui-plus build
pnpm --filter react-ui dev
```

## CI 流程（GitHub Actions）

配置文件：`.github/workflows/ci.yml`

- 触发条件：推送到 `main` 分支，以及所有 Pull Request
- 运行环境：`ubuntu-latest`、Node.js 22、pnpm 10.0.0（启用 pnpm 缓存，关闭 Turbo telemetry）
- 执行步骤（按顺序，任一步失败即中止）：

| 步骤 | 命令 | 说明 |
| --- | --- | --- |
| 安装依赖 | `pnpm install --frozen-lockfile` | 严格使用 `pnpm-lock.yaml`，lockfile 与 package.json 不一致会直接失败 |
| 代码检查 | `pnpm lint` | 递归执行各包 `lint` 脚本（`sunrise-ui-plus`、`sunrise-utils`、`react-ui`） |
| 类型检查 | `pnpm typecheck` | 通过 Turbo 执行各包 `check-types`（`sunrise-utils` 同时检查源码与 `src/spec`） |
| 单元测试 | `pnpm test` | 递归执行所有应用与库包的测试脚本 |
| 覆盖率 | `pnpm --filter sunrise-utils coverage` | 运行 `sunrise-utils` 覆盖率检查（CI 要求 100%） |
| 发布包校验 | `pnpm check:packages` | 使用 `publint` / `@arethetypeswrong/cli` 检查发布包导出与类型声明 |
| 构建 | `pnpm build` | 通过 Turbo 按依赖拓扑构建全部包与应用 |

> 说明：`check-types` 在 Turbo 中依赖上游包的 `build`，因此全新检出（没有 `dist/`）时也能正确解析工作区包的类型声明。

本地复现 CI：

```bash
pnpm install --frozen-lockfile
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## 各包发布说明

所有可发布包共用根目录的 `scripts/publish.cjs`，包内脚本统一为 `push`：

```bash
pnpm --filter sunrise-utils push
pnpm --filter sunrise-ui-plus push
pnpm --filter sunrise-cesium-utils push
pnpm --filter sunrise-deploy push
```

共享发布脚本行为：
- 默认使用当前 `package.json` 中的版本号发布；追加 `-- --bump` 可自动 patch 版本号（发布失败会自动回退）
- 追加 `-- --dry-run` 仅演练 `npm publish`，不真正发布
- 发布前临时切换到 npm 官方 registry，结束后恢复原 registry
- 仅根据进程退出码判断失败，不把 npm 的 stderr 警告当作错误
- `npm publish` 会自动触发各包的 `prepublishOnly`（`tsc`/测试/构建），确保 `dist/` 为最新产物

发布前请确认：`tsc`、测试、构建均通过。

## 文档

- 工具库文档站点（VitePress）：
  - 生成 API 文档：`pnpm --filter sunrise-utils typedoc`（根据源码生成 `packages/utils/docs/` 与 `.vitepress/sidebar.json`）
  - 开发：`pnpm --filter sunrise-utils docs:dev`
  - 构建：`pnpm --filter sunrise-utils docs:build`
  - 预览：`pnpm --filter sunrise-utils docs:preview`
- `packages/typedoc-vitepress-plugin` 负责把 Typedoc 反射数据渲染为 VitePress Markdown、索引页和侧边栏数据。

## Turborepo 任务说明

- `build`：依赖包先构建，产物缓存到各包 `dist/**`
- `dev`：持久化开发任务，不缓存
- `lint`：纯校验，无产物
- `clean`：禁用缓存，清理各包产物
- `check-types`：类型检查任务（需要在各包中提供同名脚本）
