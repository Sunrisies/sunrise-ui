---
title: "move"
pageClass: "api-page function-page"
---


# move

<Badge type="tip" text="Function" color="purple" />

## 概述

move function

## 签名

```typescript
const move = (array: T[], from: number, to: number): T[]
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| array | `T[]` | 待操作的数组 |
| from | `number` | 源位置索引 |
| to | `number` | 目标位置索引 |

## 返回值

**Type**: `T[]`

> 将数组中的元素从一个位置移动到另一个位置

## 案例1

```typescript
move([1, 2, 3, 4], 0, 2) // [2, 3, 1, 4]
move(['a', 'b', 'c'], 1, 0) // ['b', 'a', 'c']
```
