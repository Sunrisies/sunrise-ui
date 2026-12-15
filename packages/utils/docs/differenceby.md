---
title: "differenceBy"
pageClass: "api-page function-page"
---


# differenceBy

<Badge type="tip" text="Function" color="purple" />

## 概述

differenceBy function

## 签名

```typescript
const differenceBy = (array1: T[], array2: T[], key?: keyof T): T[]
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| array1 | `T[]` | 主数组 |
| array2 | `T[]` | 对比数组 |
| key | `keyof T` | 可选的键名，用于对象数组的比较 |

## 返回值

**Type**: `T[]`

> 深度比较差异，适用于对象数组

## 案例1

```typescript
differenceBy([{id: 1}, {id: 2}], [{id: 2}, {id: 3}], 'id') // [{id: 1}]
differenceBy([1, 2, 3], [2, 3, 4]) // [1]
```
