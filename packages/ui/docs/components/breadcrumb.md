# Breadcrumb 面包屑

显示当前页面在系统中的位置层级。

## 按需引入

```tsx
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "sunrise-ui-plus/Breadcrumb";
```

## 示例

```tsx
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "sunrise-ui-plus/Breadcrumb";

function Demo() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">首页</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/docs">文档</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>组件</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
```

## 组件说明

| 组件 | 说明 |
| --- | --- |
| Breadcrumb | 导航容器（`nav`，`aria-label="面包屑"`） |
| BreadcrumbList | 列表容器（`ol`） |
| BreadcrumbItem | 单个面包屑项（`li`） |
| BreadcrumbLink | 可点击链接 |
| BreadcrumbPage | 当前页面文本 |
| BreadcrumbSeparator | 分隔符，默认可使用箭头图标或自定义内容 |
