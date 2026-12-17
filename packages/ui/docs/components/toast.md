# Toast 轻提示

用于展示瞬时反馈信息，支持自动关闭、手动关闭与多种状态风格。

## 按需引入

```tsx
import { ToastProvider, useToast } from "sunrise-ui-plus/Toast";
```

## 示例

```tsx
import { ToastProvider, useToast } from "sunrise-ui-plus/Toast";

function DemoContent() {
  const { toast } = useToast();
  return (
    <button
      onClick={() => toast({ title: "保存成功", description: "数据已更新", variant: "success" })}
    >
      显示通知
    </button>
  );
}

function App() {
  return (
    <ToastProvider>
      <DemoContent />
    </ToastProvider>
  );
}
```

## API

### ToastProvider

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| className | 通知容器自定义类名 | `string` | - |

### ToastOptions

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 标题 | `React.ReactNode` | - |
| description | 描述 | `React.ReactNode` | - |
| variant | 风格 | `"default" \| "success" \| "error" \| "warning"` | `"default"` |
| duration | 自动关闭时间（毫秒），`<= 0` 不自动关闭 | `number` | `3000` |
