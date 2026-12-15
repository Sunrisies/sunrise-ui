---
title: "formatFileSize"
pageClass: "api-page function-page"
---


# formatFileSize

<Badge type="tip" text="Function" color="purple" />

## 概述

formatFileSize function

## 签名

```typescript
const formatFileSize = (bytes: number, decimals: number): string
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| bytes | `number` | 文件大小（字节） |
| decimals | `number` | 小数位数，默认为2 |

## 返回值

**Type**: `string`

> 格式化后的文件大小字符串

## 案例1

```typescript
formatFileSize(1024); // '1 KB'
formatFileSize(1048576); // '1 MB'
formatFileSize(123456789); // '117.74 MB'
```
