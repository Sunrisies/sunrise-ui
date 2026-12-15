---
title: "slice"
pageClass: "api-page function-page"
---


# slice

<Badge type="tip" text="Function" color="purple" />

## 概述

slice function

## 签名

```typescript
const slice = (array: T[], start?: number, end?: number): T[]
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| array | `T[]` | 待切片的数组 |
| start | `number` | 开始索引（支持负数） |
| end | `number` | 结束索引（支持负数） |

## 返回值

**Type**: `T[]`

> 对数组进行安全切片，支持负索引和范围验证

## 案例1

```typescript
slice([1, 2, 3, 4, 5], 1, 3) // [2, 3]
slice([1, 2, 3, 4, 5], -3) // [3, 4, 5]
slice([1, 2, 3, 4, 5], -3, -1) // [3, 4]
```
