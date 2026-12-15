---
title: "getStorageSize"
pageClass: "api-page function-page"
---


# getStorageSize

<Badge type="tip" text="Function" color="purple" />

## 概述

getStorageSize function

## 签名

```typescript
const getStorageSize = (type: StorageType): number
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| type | `StorageType` | 存储类型，默认为localStorage |

## 返回值

**Type**: `number`

> 存储大小（字节）

## 案例1

```typescript
const size = getStorageSize(); // 1024
console.log(`存储大小: ${formatFileSize(size)}`);
```
