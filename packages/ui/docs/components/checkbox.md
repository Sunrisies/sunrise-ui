# Checkbox 复选框

用于在多个选项中选择多个值，支持标签、半选状态与禁用状态。

## 按需引入

```tsx
import { Checkbox } from "sunrise-ui-plus/Checkbox";
```

## 示例

```tsx
import { Checkbox } from "sunrise-ui-plus/Checkbox";

function Demo() {
  return (
    <>
      <Checkbox label="同意条款" defaultChecked />
      <Checkbox label="半选状态" indeterminate />
      <Checkbox label="禁用状态" disabled />
    </>
  );
}
```

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| label | 标签内容 | `React.ReactNode` | - |
| indeterminate | 半选状态 | `boolean` | `false` |
| disabled | 是否禁用 | `boolean` | `false` |
| checked / defaultChecked / onChange | 原生复选框受控与非受控属性 | - | - |
| ... | 原生 input 属性 | `InputHTMLAttributes<HTMLInputElement>` | - |
