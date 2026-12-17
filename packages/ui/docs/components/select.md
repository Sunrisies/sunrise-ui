# Select 选择器

用于在多个选项中选择一个值，基于原生 `select` 封装，支持尺寸、禁用与错误状态。

## 按需引入

```tsx
import { Select } from "sunrise-ui-plus/Select";
```

## 示例

```tsx
import { Select } from "sunrise-ui-plus/Select";

function Demo() {
  return (
    <Select
      aria-label="城市"
      placeholder="请选择城市"
      options={[
        { label: "北京", value: "bj" },
        { label: "上海", value: "sh" },
        { label: "广州", value: "gz", disabled: true },
      ]}
      onChange={(event) => console.log(event.target.value)}
    />
  );
}
```

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| options | 选项列表 | `SelectOption[]` | - |
| placeholder | 占位选项文本 | `string` | - |
| size | 尺寸 | `"sm" \| "default" \| "lg"` | `"default"` |
| error | 是否错误状态 | `boolean` | `false` |
| disabled | 是否禁用 | `boolean` | `false` |
| ... | 原生 select 属性 | `SelectHTMLAttributes<HTMLSelectElement>` | - |
