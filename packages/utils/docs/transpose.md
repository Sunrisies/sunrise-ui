---
title: "transpose"
pageClass: "api-page function-page"
---


# transpose

<Badge type="tip" text="Function" color="purple" />

## 概述

transpose function

## 签名

```typescript
const transpose = (matrix: T[][]): T[][]
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| matrix | `T[][]` | 二维数组 |

## 返回值

**Type**: `T[][]`

> 将二维数组的行列互换

## 案例1

```typescript
transpose([[1, 2], [3, 4]]) // [[1, 3], [2, 4]]
transpose([['a', 'b', 'c'], ['d', 'e', 'f']]) // [['a', 'd'], ['b', 'e'], ['c', 'f']]
```
