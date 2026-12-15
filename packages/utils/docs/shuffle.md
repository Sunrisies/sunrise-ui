---
title: "shuffle"
pageClass: "api-page function-page"
---


# shuffle

<Badge type="tip" text="Function" color="purple" />

## 概述

shuffle function

## 签名

```typescript
const shuffle = (array: T[]): T[]
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| array | `T[]` | 待洗牌的数组 |

## 返回值

**Type**: `T[]`

> 随机打乱数组顺序（Fisher-Yates算法）

## 案例1

```typescript
shuffle([1, 2, 3, 4, 5]) // 例如: [3, 1, 5, 2, 4]
shuffle(['a', 'b', 'c']) // 例如: ['c', 'a', 'b']
```
