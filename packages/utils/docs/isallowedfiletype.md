---
title: "isAllowedFileType"
pageClass: "api-page function-page"
---


# isAllowedFileType

<Badge type="tip" text="Function" color="purple" />

## 概述

isAllowedFileType function

## 签名

```typescript
const isAllowedFileType = (file: File, allowedTypes: string[]): boolean
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| file | `File` | 文件对象 |
| allowedTypes | `string[]` | 允许的MIME类型数组 |

## 返回值

**Type**: `boolean`

> 是否为允许的文件类型

## 案例1

```typescript
const file = fileInput.files?.[0];
if (file && isAllowedFileType(file, ['image/jpeg', 'image/png'])) {
  console.log('允许的图片类型');
} else {
  console.log('不允许的文件类型');
}
```
