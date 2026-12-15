---
title: "intersectionBy"
pageClass: "api-page function-page"
---


# intersectionBy

<Badge type="tip" text="Function" color="purple" />

## 概述

intersectionBy function

## 签名

```typescript
const intersectionBy = (array1: T[], array2: T[], key?: keyof T): T[]
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| array1 | `T[]` | 第一个数组 |
| array2 | `T[]` | 第二个数组 |
| key | `keyof T` | 可选的键名，用于对象数组的比较 |

## 返回值

**Type**: `T[]`

> 深度比较交集，适用于对象数组

## 案例1

```typescript
intersectionBy([{id: 1}, {id: 2}], [{id: 2}, {id: 3}], 'id') // [{id: 2}]
intersectionBy([1, 2, 3], [2, 3, 4]) // [2, 3]
```
