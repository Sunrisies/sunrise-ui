---
title: "max"
pageClass: "api-page function-page"
---


# max

<Badge type="tip" text="Function" color="purple" />

## 概述

max function

## 签名

```typescript
const max = (array: number[]): number
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| array | `number[]` | 数字数组 |

## 返回值

**Type**: `number`

> 获取数组中的最大值

## 案例1

```typescript
max([1, 5, 3]) // 5
max([-1, -5, -3]) // -1
max([]) // -Infinity
```
