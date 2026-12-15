---
title: "repeat"
pageClass: "api-page function-page"
---


# repeat

<Badge type="tip" text="Function" color="purple" />

## 概述

数组重复

重复数组元素指定次数

## 签名

```typescript
const repeat = (array: T[], times: number): T[]
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| array | `T[]` | 要重复的数组 |
| times | `number` | 重复次数 |

## 返回值

**Type**: `T[]`

> 重复后的数组

## 案例1

```typescript
repeat([1, 2], 2) // [1, 2, 1, 2]
repeat(['a'], 3) // ['a', 'a', 'a']
repeat([1, 2], 0) // []
```
