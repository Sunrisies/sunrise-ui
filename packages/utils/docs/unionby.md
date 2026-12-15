---
title: "unionBy"
pageClass: "api-page function-page"
---


# unionBy

<Badge type="tip" text="Function" color="purple" />

## 概述

unionBy function

## 签名

```typescript
const unionBy = (array1: T[], array2: T[], key?: keyof T): T[]
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| array1 | `T[]` | 第一个数组 |
| array2 | `T[]` | 第二个数组 |
| key | `keyof T` | 可选的键名，用于对象数组的比较 |

## 返回值

**Type**: `T[]`

> 深度比较并集，适用于对象数组

## 案例1

```typescript
unionBy([{id: 1}, {id: 2}], [{id: 2}, {id: 3}], 'id') // [{id: 1}, {id: 2}, {id: 3}]
unionBy([1, 2], [2, 3]) // [1, 2, 3]
```
