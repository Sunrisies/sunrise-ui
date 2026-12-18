# Badge 徽标

用于标记状态、分类或数量的小型标签组件。

## 按需引入

```tsx
import { Badge } from "sunrise-ui-plus/Badge";
```

## 示例

```tsx
import { Badge } from "sunrise-ui-plus/Badge";

function Demo() {
  return (
    <>
      <Badge>默认</Badge>
      <Badge variant="success">成功</Badge>
      <Badge variant="warning">警告</Badge>
      <Badge variant="destructive">错误</Badge>
      <Badge variant="outline">轮廓</Badge>
    </>
  );
}
```

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| variant | 徽标风格 | `"default" \| "secondary" \| "success" \| "warning" \| "destructive" \| "outline"` | `"default"` |
| className | 自定义类名 | `string` | - |
| ... | 原生 span 属性 | `HTMLAttributes<HTMLSpanElement>` | - |
