---
title: "sample"
pageClass: "api-page function-page"
---


# sample

<Badge type="tip" text="Function" color="purple" />

## 概述

sample function

## 签名

```typescript
const sample = (array: T[], size: number): T[]
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| array | `T[]` | 待抽样的数组 |
| size | `number` | 抽样数量 |

## 返回值

**Type**: `T[]`

> 从数组中随机抽取指定数量的元素

## 案例1

```typescript
sample([1, 2, 3, 4, 5], 2) // 例如: [3, 1]
sample(['a', 'b', 'c', 'd'], 3) // 例如: ['c', 'a', 'd']
```
