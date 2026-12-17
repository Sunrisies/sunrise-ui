# Tabs 标签页

用于在同一区域切换不同内容视图，支持受控/非受控与横向/纵向布局。

## 按需引入

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from "sunrise-ui-plus/Tabs";
```

## 示例

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from "sunrise-ui-plus/Tabs";

function Demo() {
  return (
    <Tabs defaultValue="profile">
      <TabsList>
        <TabsTrigger value="profile">资料</TabsTrigger>
        <TabsTrigger value="settings">设置</TabsTrigger>
      </TabsList>
      <TabsContent value="profile">个人资料内容</TabsContent>
      <TabsContent value="settings">设置内容</TabsContent>
    </Tabs>
  );
}
```

## API

| 组件 | 属性 | 说明 | 默认值 |
| --- | --- | --- | --- |
| Tabs | value / defaultValue | 受控/非受控当前值 | - |
| Tabs | onValueChange | 切换回调 | - |
| Tabs | orientation | 排列方向 | `"horizontal"` |
| TabsTrigger | value | 标签值 | - |
| TabsTrigger | disabled | 是否禁用 | `false` |
| TabsContent | value | 对应标签值 | - |
