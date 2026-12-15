---
title: "isFileSizeExceeded"
pageClass: "api-page function-page"
---


# isFileSizeExceeded

<Badge type="tip" text="Function" color="purple" />

## 概述

isFileSizeExceeded function

## 签名

```typescript
const isFileSizeExceeded = (file: File, maxSizeInMB: number): boolean
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| file | `File` | 文件对象 |
| maxSizeInMB | `number` | 最大文件大小（MB） |

## 返回值

**Type**: `boolean`

> 是否超过大小限制

## 案例1

```typescript
const file = fileInput.files?.[0];
if (file && isFileSizeExceeded(file, 5)) {
  console.log('文件大小超过5MB限制');
}
```
