---
title: "removeStorageItem"
pageClass: "api-page function-page"
---


# removeStorageItem

<Badge type="tip" text="Function" color="purple" />

## 概述

removeStorageItem function

## 签名

```typescript
const removeStorageItem = (key: string, type: StorageType): void
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| key | `string` | 存储键 |
| type | `StorageType` | 存储类型，默认为localStorage |

## 返回值

**Type**: `void`

> ```typescript
removeStorageItem('username');
removeStorageItem('tempData', StorageType.Session);
```

## 案例1

```typescript
removeStorageItem('username');
removeStorageItem('tempData', StorageType.Session);
```
