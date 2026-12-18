# Sunrise UI

一个基于 React 19 的轻量级组件库，提供 `Button`、`Card`、`Input`（含 `TextArea`、`Search`、`Password`）、`Table`、`Pagination`、`DataTable`、`Select`、`Checkbox`、`Switch`、`Tabs`、`Dialog`、`Toast`、`Badge`、`Skeleton`、`Tooltip`、`Breadcrumb`、`Accordion` 等组件。组件内部使用 TailwindCSS 类名编写，开发体验友好；同时在打包阶段会生成 `dist/styles.css`，确保在未集成 Tailwind 的项目中也能正常显示。

## 安装

```bash
npm install sunrise-ui-plus
# 或
pnpm add sunrise-ui-plus
# 或
yarn add sunrise-ui-plus
```

## 环境要求

- React/ReactDOM 19.x
- Node.js ≥ 18，建议配合 `pnpm@10`

## 开始使用

### 1. 引入样式

在应用入口文件中引入组件库样式：

```tsx
import "sunrise-ui-plus/styles.css";
```

### 2. 按需引入组件

```tsx
// 全量引入
import { Button, Card, Input } from "sunrise-ui-plus";

// 或按需引入（推荐）
import { Button } from "sunrise-ui-plus/Button";
import { Card } from "sunrise-ui-plus/Card";
import { Input, TextArea, Search, Password } from "sunrise-ui-plus/Input";
```

## 组件文档

> **注意**：所有组件都支持按需导入，例如 `import { Button } from 'sunrise-ui-plus/Button'`，也可以使用通配符导入 `import { Button } from 'sunrise-ui-plus'`。

### Button 按钮

按钮用于开始一个即时操作。

#### 按需引入

```tsx
import { Button } from "sunrise-ui-plus/Button";
```

#### 示例

```tsx
import { Button } from "sunrise-ui-plus/Button";

function Demo() {
  return (
    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
      <Button variant="default">默认按钮</Button>
      <Button variant="destructive">危险按钮</Button>
      <Button variant="outline">轮廓按钮</Button>
      <Button variant="secondary">次要按钮</Button>
      <Button variant="ghost">幽灵按钮</Button>
      <Button variant="link">链接按钮</Button>
    </div>
  );
}
```

#### API

| 属性      | 说明             | 类型                                                                                | 默认值      |
| --------- | ---------------- | ----------------------------------------------------------------------------------- | ----------- |
| variant   | 按钮类型         | `'default' \| 'destructive' \| 'outline-solid' \| 'secondary' \| 'ghost' \| 'link'` | `'default'` |
| size      | 按钮尺寸         | `'sm' \| 'default' \| 'lg' \| 'icon'`                                               | `'default'` |
| disabled  | 是否禁用         | `boolean`                                                                           | `false`     |
| className | 自定义类名       | `string`                                                                            | -           |
| ...       | 原生 button 属性 | `ButtonHTMLAttributes<HTMLButtonElement>`                                           | -           |

### Card 卡片

基础容器，用来展示内容。

#### 按需引入

```tsx
import { Card } from "sunrise-ui-plus/Card";
```

#### 示例

```tsx
import { Card } from "sunrise-ui-plus/Card";

function Demo() {
  return (
    <Card title="卡片标题" extra={<a>更多</a>}>
      <p>卡片内容</p>
    </Card>
  );
}
```

#### API

| 属性      | 说明               | 类型                             | 默认值 |
| --------- | ------------------ | -------------------------------- | ------ |
| title     | 卡片标题           | `ReactNode`                      | -      |
| extra     | 卡片右上角操作区域 | `ReactNode`                      | -      |
| className | 自定义类名         | `string`                         | -      |
| children  | 卡片内容           | `ReactNode`                      | -      |
| ...       | 原生 div 属性      | `HTMLAttributes<HTMLDivElement>` | -      |

### Input 输入框

通过鼠标或键盘输入内容。

#### 按需引入

```tsx
import { Input, TextArea, Search, Password } from "sunrise-ui-plus/Input";
```

#### 示例

```tsx
import { Input, TextArea, Search, Password } from "sunrise-ui-plus/Input";

function Demo() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      <Input placeholder="请输入内容" />
      <TextArea placeholder="请输入多行文本" rows={4} />
      <Search placeholder="搜索内容" onSearch={(value) => console.log(value)} />
      <Password placeholder="请输入密码" />
    </div>
  );
}
```

#### API

##### Input

| 属性         | 说明             | 类型                                         | 默认值  |
| ------------ | ---------------- | -------------------------------------------- | ------- |
| placeholder  | 输入框占位文本   | `string`                                     | -       |
| value        | 输入框内容       | `string`                                     | -       |
| defaultValue | 输入框默认内容   | `string`                                     | -       |
| disabled     | 是否禁用         | `boolean`                                    | `false` |
| className    | 自定义类名       | `string`                                     | -       |
| onChange     | 内容变化时的回调 | `(e: ChangeEvent<HTMLInputElement>) => void` | -       |
| ...          | 原生 input 属性  | `InputHTMLAttributes<HTMLInputElement>`      | -       |

##### TextArea

| 属性 | 说明                  | 类型                                          | 默认值 |
| ---- | --------------------- | --------------------------------------------- | ------ |
| rows | 文本域高度            | `number`                                      | 4      |
| ...  | 继承 Input 的所有属性 |                                               |        |
| ...  | 原生 textarea 属性    | `TextareaHTMLAttributes<HTMLTextAreaElement>` | -      |

##### Search

| 属性     | 说明                       | 类型                      | 默认值 |
| -------- | -------------------------- | ------------------------- | ------ |
| onSearch | 点击搜索或按下回车时的回调 | `(value: string) => void` | -      |
| ...      | 继承 Input 的所有属性      |                           |        |

##### Password

| 属性             | 说明                  | 类型      | 默认值 |
| ---------------- | --------------------- | --------- | ------ |
| visibilityToggle | 是否显示切换按钮      | `boolean` | `true` |
| ...              | 继承 Input 的所有属性 |           |        |

### Table 表格

使用文档与 API 已迁移至 `./docs/components/table.md`。

### DataTable 数据表格

集成了表格和分页功能的高级数据展示组件，支持列配置、数据分页、自定义渲染等功能。

#### 按需引入

```tsx
import { DataTable } from "sunrise-ui-plus/DataTable";
```

#### 示例

```tsx
import { DataTable, type Column } from "sunrise-ui-plus/DataTable";
import { useState } from "react";

interface DataType {
  id: number;
  name: string;
  age: number;
  address: string;
}

function Demo() {
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  // 模拟数据
  const data: DataType[] = Array.from({ length: 23 }).map((_, i) => ({
    id: i + 1,
    name: `用户 ${i + 1}`,
    age: Math.floor(Math.random() * 40) + 18,
    address: `地址 ${i + 1}`,
  }));

  // 列定义
  const columns: Column<DataType>[] = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      width: 80,
    },
    {
      title: "姓名",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "年龄",
      dataIndex: "age",
      key: "age",
      width: 100,
      align: "center",
    },
    {
      title: "地址",
      dataIndex: "address",
      key: "address",
    },
  ];

  return (
    <DataTable
      dataSource={data}
      columns={columns}
      pagination={{
        current: currentPage,
        pageSize,
        total: data.length,
        onChange: (page) => setCurrentPage(page),
      }}
    />
  );
}
```

#### API

详细的 API 文档请参考 `./docs/components/data-table.md`。

## 开发与构建

- 开发监听：`pnpm --filter sunrise-ui-plus dev`
- 构建产物：`pnpm --filter sunrise-ui-plus build`（输出到 `dist/`，包含 `index.mjs` 与 `styles.css`）
- 代码检查：`pnpm --filter sunrise-ui-plus lint`
- 清理：`pnpm --filter sunrise-ui-plus clean`

## 说明

- 打包使用 `tsdown`，并通过 Tailwind CLI 生成仅包含库所用类的 `styles.css`
- 默认不注入 reset/base，仅生成 `utilities`，避免与宿主项目样式冲突
- 在未集成 Tailwind 的项目中，手动引入样式：`import 'sunrise-ui-plus/styles.css'`
- 支持按需导入，减少最终打包体积

## 贡献

欢迎提交 issue 和 pull request 来帮助改进项目。

## 许可证

MIT

## 新增组件

### Select / Checkbox / Switch

```tsx
import { Select, Checkbox, Switch } from "sunrise-ui-plus"

<Select
  aria-label="城市"
  placeholder="请选择城市"
  options={[
    { label: "北京", value: "bj" },
    { label: "上海", value: "sh" },
  ]}
/>
<Checkbox label="同意条款" defaultChecked />
<Switch aria-label="启用" defaultChecked />
```

### Tabs

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from "sunrise-ui-plus"

<Tabs defaultValue="profile">
  <TabsList>
    <TabsTrigger value="profile">资料</TabsTrigger>
    <TabsTrigger value="settings">设置</TabsTrigger>
  </TabsList>
  <TabsContent value="profile">个人资料内容</TabsContent>
  <TabsContent value="settings">设置内容</TabsContent>
</Tabs>
```

### Dialog

```tsx
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "sunrise-ui-plus"

<Dialog>
  <DialogTrigger>打开</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>标题</DialogTitle>
      <DialogDescription>描述信息</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose>关闭</DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

### Toast

```tsx
import { ToastProvider, useToast } from "sunrise-ui-plus"

function Demo() {
  const { toast } = useToast()
  return (
    <button onClick={() => toast({ title: "保存成功", variant: "success" })}>
      保存
    </button>
  )
}

<ToastProvider>
  <Demo />
</ToastProvider>
```

### DataTable 增强

`DataTable` 新增列排序、列筛选与行选择能力：

```tsx
<DataTable
  dataSource={rows}
  columns={[
    { key: "name", title: "姓名", dataIndex: "name", sortable: true, filterable: true },
    { key: "age", title: "年龄", dataIndex: "age", sortable: true },
  ]}
  rowKey="id"
  rowSelection={{ onChange: (keys, rows) => console.log(keys, rows) }}
  pagination={{ current: 1, pageSize: 10, total: rows.length, onChange: () => {} }}
/>
```


### 其他组件

```tsx
import {
  Badge,
  Skeleton,
  Tooltip,
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "sunrise-ui-plus"

<Badge variant="success">运行中</Badge>
<Skeleton className="h-4 w-40" />
<Tooltip content="提示文字"><button>悬停查看</button></Tooltip>

<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink href="/">首页</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbPage>当前页</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>

<Accordion type="single" collapsible>
  <AccordionItem value="1">
    <AccordionTrigger>第一项</AccordionTrigger>
    <AccordionContent>内容</AccordionContent>
  </AccordionItem>
</Accordion>
```
