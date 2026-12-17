# Switch 开关

用于表示开关状态切换，支持受控/非受控模式与多种尺寸。

## 按需引入

```tsx
import { Switch } from "sunrise-ui-plus/Switch";
```

## 示例

```tsx
import { useState } from "react";
import { Switch } from "sunrise-ui-plus/Switch";

function Demo() {
  const [checked, setChecked] = useState(false);
  return (
    <Switch
      aria-label="启用通知"
      checked={checked}
      onCheckedChange={setChecked}
      size="default"
    />
  );
}
```

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| checked | 受控选中状态 | `boolean` | - |
| defaultChecked | 非受控默认选中状态 | `boolean` | `false` |
| onCheckedChange | 状态变化回调 | `(checked: boolean) => void` | - |
| size | 尺寸 | `"sm" \| "default" \| "lg"` | `"default"` |
| disabled | 是否禁用 | `boolean` | `false` |
