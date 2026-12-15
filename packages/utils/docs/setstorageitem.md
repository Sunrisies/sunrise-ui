---
title: "setStorageItem"
pageClass: "api-page function-page"
---


# setStorageItem

<Badge type="tip" text="Function" color="purple" />

## 概述

setStorageItem function

## 签名

```typescript
const setStorageItem = (key: string, value: T, expire?: number, type: StorageType): void
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| key | `string` | 存储键 |
| value | `T` | 存储值 |
| expire | `number` | 过期时间（毫秒），可选 |
| type | `StorageType` | 存储类型，默认为localStorage |

## 返回值

**Type**: `void`

> ```typescript
// 简单存储
setStorageItem('username', 'john_doe');

// 带过期时间的存储（1小时后过期）
setStorageItem('token', 'abc123', 3600000);

// 存储到sessionStorage
setStorageItem('tempData', { id: 1 }, 0, StorageType.Session);
```

## 案例1

```typescript
// 简单存储
setStorageItem('username', 'john_doe');

// 带过期时间的存储（1小时后过期）
setStorageItem('token', 'abc123', 3600000);

// 存储到sessionStorage
setStorageItem('tempData', { id: 1 }, 0, StorageType.Session);
```
