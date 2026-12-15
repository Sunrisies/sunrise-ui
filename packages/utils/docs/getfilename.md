---
title: "getFileName"
pageClass: "api-page function-page"
---


# getFileName

<Badge type="tip" text="Function" color="purple" />

## 概述

getFileName function

## 签名

```typescript
const getFileName = (filename: string): string
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| filename | `string` | 文件名 |

## 返回值

**Type**: `string`

> 不包含扩展名的文件名

## 案例1

```typescript
getFileName('document.pdf'); // 'document'
getFileName('path/to/image.jpeg'); // 'image'
```
