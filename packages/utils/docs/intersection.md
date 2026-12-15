---
title: "intersection"
pageClass: "api-page function-page"
---


# intersection

<Badge type="tip" text="Function" color="purple" />

## 概述

intersection function

## 签名

```typescript
const intersection = (array1: T[], array2: T[]): T[]
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| array1 | `T[]` | 第一个数组 |
| array2 | `T[]` | 第二个数组 |

## 返回值

**Type**: `T[]`

> 计算两个数组的交集（同时存在于两个数组中的元素）

## 案例1

```typescript
intersection([1, 2, 3], [2, 3, 4]) // [2, 3]
intersection(['a', 'b', 'c'], ['b', 'c', 'd']) // ['b', 'c']
```
