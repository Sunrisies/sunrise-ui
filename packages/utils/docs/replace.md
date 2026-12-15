---
title: "replace"
pageClass: "api-page function-page"
---


# replace

<Badge type="tip" text="Function" color="purple" />

## 概述

replace function

## 签名

```typescript
const replace = (array: T[], index: number, newValue: T): T[]
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| array | `T[]` | 待操作的数组 |
| index | `number` | 要替换的位置索引 |
| newValue | `T` | 新值 |

## 返回值

**Type**: `T[]`

> 替换数组中指定位置的元素

## 案例1

```typescript
replace([1, 2, 3], 1, 99) // [1, 99, 3]
replace(['a', 'b', 'c'], 0, 'x') // ['x', 'b', 'c']
```
