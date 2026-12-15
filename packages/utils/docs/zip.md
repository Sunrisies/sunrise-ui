---
title: "zip"
pageClass: "api-page function-page"
---


# zip

<Badge type="tip" text="Function" color="purple" />

## 概述

数组拉链

将多个数组按位置组合成元组数组

## 签名

```typescript
const zip = (arrays: mapped): T[]
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| arrays | `mapped` | 待拉链的数组们 |

## 返回值

**Type**: `T[]`

> 拉链后的元组数组

## 案例1

```typescript
zip([1, 2], ['a', 'b']) // [[1, 'a'], [2, 'b']]
zip([1, 2, 3], ['a', 'b'], [true, false]) // [[1, 'a', true], [2, 'b', false]]
```
