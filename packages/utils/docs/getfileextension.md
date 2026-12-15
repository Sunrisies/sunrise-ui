---
title: "getFileExtension"
pageClass: "api-page function-page"
---


# getFileExtension

<Badge type="tip" text="Function" color="purple" />

## 概述

getFileExtension function

## 签名

```typescript
const getFileExtension = (filename: string): string
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| filename | `string` | 文件名 |

## 返回值

**Type**: `string`

> 文件扩展名（不包含点）

## 案例1

```typescript
getFileExtension('document.pdf'); // 'pdf'
getFileExtension('image.jpeg'); // 'jpeg'
getFileExtension('archive.tar.gz'); // 'gz'
```
