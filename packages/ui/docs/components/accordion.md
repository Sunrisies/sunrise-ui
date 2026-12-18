# Accordion 折叠面板

用于分组展示可折叠的内容区域。

## 按需引入

```tsx
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "sunrise-ui-plus/Accordion";
```

## 示例

```tsx
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "sunrise-ui-plus/Accordion";

function Demo() {
  return (
    <Accordion type="single" collapsible defaultValue="item-1">
      <AccordionItem value="item-1">
        <AccordionTrigger>第一项</AccordionTrigger>
        <AccordionContent>第一项内容</AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>第二项</AccordionTrigger>
        <AccordionContent>第二项内容</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
```

## API

### Accordion

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| type | 展开模式 | `"single" \| "multiple"` | `"single"` |
| value | 受控展开项 | `string \| string[]` | - |
| defaultValue | 非受控默认展开项 | `string \| string[]` | - |
| onValueChange | 展开变化回调 | `(value: string \| string[] \| undefined) => void` | - |
| collapsible | single 模式是否允许收起 | `boolean` | `true` |

### AccordionItem / Trigger / Content

| 组件 | 属性 | 说明 |
| --- | --- | --- |
| AccordionItem | value | 折叠项唯一值 |
| AccordionTrigger | 原生 button 属性 | 点击切换展开状态 |
| AccordionContent | 原生 div 属性 | 展开时显示的内容区域 |
