---
title: "average"
pageClass: "api-page function-page"
---


# average

<Badge type="tip" text="Function" color="purple" />

## 概述

数组平均值

计算数组中所有数字的平均值

## 签名

```typescript
const average = (array: number[]): number
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| array | `number[]` | 数字数组 |

## 返回值

**Type**: `number`

> 平均值，空数组返回 0

## 案例1

```typescript
average([1, 2, 3]) // 2
average([1.5, 2.5, 3]) // 2.333...
average([]) // 0
```
