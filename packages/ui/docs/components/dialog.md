# Dialog 对话框

用于展示模态内容，支持点击遮罩、按 Esc 关闭，以及受控/非受控状态。

## 按需引入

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
} from "sunrise-ui-plus/Dialog";
```

## 示例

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
} from "sunrise-ui-plus/Dialog";

function Demo() {
  return (
    <Dialog>
      <DialogTrigger>打开对话框</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>确认操作</DialogTitle>
          <DialogDescription>此操作不可撤销，请确认是否继续。</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose>关闭</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
```

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| Dialog.open | 受控打开状态 | `boolean` | - |
| Dialog.defaultOpen | 非受控默认打开状态 | `boolean` | `false` |
| Dialog.onOpenChange | 打开状态变化回调 | `(open: boolean) => void` | - |
| DialogContent.showCloseButton | 是否显示关闭按钮 | `boolean` | `true` |
