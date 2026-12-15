---
title: "pad"
pageClass: "api-page function-page"
---


# pad

<Badge type="tip" text="Function" color="purple" />

## 概述

pad function

## 签名

```typescript
const pad = (array: T[], length: number, value: T): T[]
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| array | `T[]` | 待补全的数组 |
| length | `number` | 目标长度 |
| value | `T` | 补全使用的值 |

## 返回值

**Type**: `T[]`

> 使用指定值补全数组到指定长度

## 案例1

```typescript
pad([1, 2], 5, 0) // [1, 2, 0, 0, 0]
pad(['a'], 3, 'x') // ['a', 'x', 'x']
pad([1, 2, 3], 2, 0) // [1, 2, 3]
```
