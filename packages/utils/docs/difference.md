---
title: "difference"
pageClass: "api-page function-page"
---


# difference

<Badge type="tip" text="Function" color="purple" />

## 概述

difference function

## 签名

```typescript
const difference = (array1: T[], array2: T[]): T[]
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| array1 | `T[]` | 主数组 |
| array2 | `T[]` | 对比数组 |

## 返回值

**Type**: `T[]`

> 计算两个数组的差集（在array1中但不在array2中的元素）

## 案例1

```typescript
difference([1, 2, 3], [2, 3, 4]) // [1]
difference(['a', 'b', 'c'], ['b', 'c', 'd']) // ['a']
```
