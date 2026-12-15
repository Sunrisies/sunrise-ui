---
title: "clearStorage"
pageClass: "api-page function-page"
---


# clearStorage

<Badge type="tip" text="Function" color="purple" />

## 概述

clearStorage function

## 签名

```typescript
const clearStorage = (type: StorageType): void
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| type | `StorageType` | 存储类型，默认为localStorage |

## 返回值

**Type**: `void`

> ```typescript
clearStorage(); // 清空localStorage
clearStorage(StorageType.Session); // 清空sessionStorage
```

## 案例1

```typescript
clearStorage(); // 清空localStorage
clearStorage(StorageType.Session); // 清空sessionStorage
```
