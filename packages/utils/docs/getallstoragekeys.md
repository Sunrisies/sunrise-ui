---
title: "getAllStorageKeys"
pageClass: "api-page function-page"
---


# getAllStorageKeys

<Badge type="tip" text="Function" color="purple" />

## 概述

getAllStorageKeys function

## 签名

```typescript
const getAllStorageKeys = (type: StorageType): string[]
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| type | `StorageType` | 存储类型，默认为localStorage |

## 返回值

**Type**: `string[]`

> 存储键数组

## 案例1

```typescript
const keys = getAllStorageKeys(); // ['username', 'token', 'settings']
```
