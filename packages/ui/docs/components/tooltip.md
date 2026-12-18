# Tooltip 文字提示

鼠标悬停或聚焦时显示的文字提示。

## 按需引入

```tsx
import { Tooltip } from "sunrise-ui-plus/Tooltip";
```

## 示例

```tsx
import { Tooltip } from "sunrise-ui-plus/Tooltip";

function Demo() {
  return (
    <Tooltip content="这是一段提示文字" side="top" delay={100}>
      <button type="button">悬停查看</button>
    </Tooltip>
  );
}
```

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| content | 提示内容 | `React.ReactNode` | - |
| children | 触发提示的元素 | `React.ReactElement` | - |
| side | 显示方向 | `"top" \| "bottom" \| "left" \| "right"` | `"top"` |
| delay | 显示延迟（毫秒） | `number` | `0` |
| className | 外层容器自定义类名 | `string` | - |
