---
title: "flatten"
pageClass: "api-page function-page"
---


# flatten

<Badge type="tip" text="Function" color="purple" />

## 概述

flatten function

## 签名

```typescript
const flatten = (array: any[]): T[]
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| array | `any[]` | 待扁平化的数组 |

## 返回值

**Type**: `T[]`

> 将多维数组转换为一维数组

## 案例1

```typescript
flatten([1, [2, 3], [4, [5, 6]]]) // [1, 2, 3, 4, 5, 6]
flatten(['a', ['b', ['c']]]) // ['a', 'b', 'c']
```
