# Sunrise UI

一个基于 React 19 的轻量级组件库，提供基础表单、布局、导航、反馈与数据展示组件。组件内部使用 TailwindCSS 类名编写，并在构建阶段生成 `dist/styles.css`。

## 特性

- 🚀 **轻量级** - 基于现代构建工具，支持按需加载
- 🎨 **美观** - 使用 Tailwind CSS 构建，提供一致的设计语言
- 📦 **按需引入** - 支持按需引入组件，减少打包体积
- 🔧 **TypeScript** - 完全使用 TypeScript 编写，提供完整的类型支持
- ♿ **可访问性** - 表单与交互组件内置基础 ARIA 属性与键盘支持

## 安装

```bash
npm install sunrise-ui-plus
# 或
pnpm add sunrise-ui-plus
# 或
yarn add sunrise-ui-plus
```

## 快速开始

### 1. 引入样式

```tsx
import "sunrise-ui-plus/styles.css";
```

### 2. 使用组件

```tsx
import { Button } from "sunrise-ui-plus/Button";

export function App() {
  return <Button>点击我</Button>;
}
```

## 环境要求

- React/ReactDOM 19.x（peerDependencies 支持 `>=18.0.0`）
- Node.js ≥ 18，建议配合 `pnpm@10`

## 开发与构建

- 开发监听：`pnpm --filter sunrise-ui-plus dev`
- 构建产物：`pnpm --filter sunrise-ui-plus build`（输出到 `dist/`，包含 `index.mjs` 与 `styles.css`）
- 类型检查：`pnpm --filter sunrise-ui-plus type-check`
- 代码检查：`pnpm --filter sunrise-ui-plus lint`
- 单元测试：`pnpm --filter sunrise-ui-plus test`
- 清理：`pnpm --filter sunrise-ui-plus clean`

## 组件列表

### 基础组件

- [Button 按钮](./components/button.md)
- [Card 卡片](./components/card.md)
- [Input 输入框](./components/input.md)
- [Select 选择器](./components/select.md)
- [Checkbox 复选框](./components/checkbox.md)
- [Switch 开关](./components/switch.md)
- [Badge 徽标](./components/badge.md)
- [Skeleton 骨架屏](./components/skeleton.md)
- [Tooltip 文字提示](./components/tooltip.md)

### 导航与反馈

- [Tabs 标签页](./components/tabs.md)
- [Dialog 对话框](./components/dialog.md)
- [Toast 轻提示](./components/toast.md)
- [Pagination 分页](./components/pagination.md)
- [Breadcrumb 面包屑](./components/breadcrumb.md)
- [Accordion 折叠面板](./components/accordion.md)

### 数据展示

- [Table 表格](./components/table.md)
- [DataTable 数据表格](./components/data-table.md)
