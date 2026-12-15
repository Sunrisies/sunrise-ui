---
title: "partition"
pageClass: "api-page function-page"
---


# partition

<Badge type="tip" text="Function" color="purple" />

## 概述

数组分区

根据条件将数组分成两个数组

## 签名

```typescript
const partition = (array: T[], predicate: (item: T) => boolean): tuple
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| array | `T[]` | 待分区的数组 |
| predicate | `(item: T) => boolean` | 分区条件函数 |

## 返回值

**Type**: `tuple`

> [满足条件的数组, 不满足条件的数组]

## 案例1

```typescript
partition([1, 2, 3, 4, 5], n => n % 2 === 0) // [[2, 4], [1, 3, 5]]
partition(['a', 'b', 'c'], s => s > 'a') // [['b', 'c'], ['a']]
```
