---
title: "min"
pageClass: "api-page function-page"
---


# min

<Badge type="tip" text="Function" color="purple" />

## 概述

数组最小值

获取数组中的最小值

## 签名

```typescript
const min = (array: number[]): number
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| array | `number[]` | 数字数组 |

## 返回值

**Type**: `number`

> 最小值，空数组返回 Infinity

## 案例1

```typescript
min([1, 5, 3]) // 1
min([-1, -5, -3]) // -5
min([]) // Infinity
```
