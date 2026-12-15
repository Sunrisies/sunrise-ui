---
title: "uniqueBy"
pageClass: "api-page function-page"
---


# uniqueBy

<Badge type="tip" text="Function" color="purple" />

## 概述

数组去重（深度）

深度比较去重，适用于对象数组

## 签名

```typescript
const uniqueBy = (array: T[], key?: keyof T): T[]
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| array | `T[]` | 待去重的数组 |
| key | `keyof T` | 可选的键名，用于对象数组的去重 |

## 返回值

**Type**: `T[]`

> 去重后的新数组

## 案例1

```typescript
uniqueBy([{id: 1, name: 'a'}, {id: 1, name: 'b'}], 'id') // [{id: 1, name: 'a'}]
uniqueBy([{x: 1, y: 2}, {x: 1, y: 2}]) // [{x: 1, y: 2}]
```
