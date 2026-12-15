---
title: "chunk"
pageClass: "api-page function-page"
---


# chunk

<Badge type="tip" text="Function" color="purple" />

## 概述

chunk function

## 签名

```typescript
const chunk = (array: T[], size: number): T[][]
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| array | `T[]` | 待分块的数组 |
| size | `number` | 每个子数组的大小 |

## 返回值

**Type**: `T[][]`

> 将数组分割成指定大小的多个子数组

## 案例1

```typescript
chunk([1, 2, 3, 4, 5], 2) // [[1, 2], [3, 4], [5]]
chunk(['a', 'b', 'c', 'd'], 3) // [['a', 'b', 'c'], ['d']]
```
