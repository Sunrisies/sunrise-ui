---
title: "union"
pageClass: "api-page function-page"
---


# union

<Badge type="tip" text="Function" color="purple" />

## 概述

union function

## 签名

```typescript
const union = (array1: T[], array2: T[]): T[]
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| array1 | `T[]` | 第一个数组 |
| array2 | `T[]` | 第二个数组 |

## 返回值

**Type**: `T[]`

> 计算两个数组的并集（合并并去重）

## 案例1

```typescript
union([1, 2, 3], [2, 3, 4]) // [1, 2, 3, 4]
union(['a', 'b'], ['b', 'c']) // ['a', 'b', 'c']
```
