# Skeleton 骨架屏

在内容加载完成前展示占位骨架，支持矩形与圆形。

## 按需引入

```tsx
import { Skeleton } from "sunrise-ui-plus/Skeleton";
```

## 示例

```tsx
import { Skeleton } from "sunrise-ui-plus/Skeleton";

function Demo() {
  return (
    <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
      <Skeleton circle className="h-10 w-10" />
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-4 w-24" />
      </div>
    </div>
  );
}
```

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| circle | 是否显示为圆形 | `boolean` | `false` |
| className | 自定义类名 | `string` | - |
| ... | 原生 div 属性 | `HTMLAttributes<HTMLDivElement>` | - |
