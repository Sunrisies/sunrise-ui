---
title: "getStorageItem"
pageClass: "api-page function-page"
---


# getStorageItem

<Badge type="tip" text="Function" color="purple" />

## 概述

getStorageItem function

## 签名

```typescript
const getStorageItem = (key: string, type: StorageType): T
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| key | `string` | 存储键 |
| type | `StorageType` | 存储类型，默认为localStorage |

## 返回值

**Type**: `T`

> 存储值，如果不存在或已过期则返回null

## 案例1

```typescript
const username = getStorageItem('username'); // 'john_doe' 或 null
const token = getStorageItem('token'); // 如果已过期则为null
```
