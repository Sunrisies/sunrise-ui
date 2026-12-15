---
title: "insert"
pageClass: "api-page function-page"
---


# insert

<Badge type="tip" text="Function" color="purple" />

## 概述

insert function

## 签名

```typescript
const insert = (array: T[], index: number, value: T): T[]
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| array | `T[]` | 待操作的数组 |
| index | `number` | 插入位置索引 |
| value | `T` | 要插入的元素 |

## 返回值

**Type**: `T[]`

> 在指定位置插入元素

## 案例1

```typescript
insert([1, 2, 3], 1, 99) // [1, 99, 2, 3]
insert(['a', 'c'], 1, 'b') // ['a', 'b', 'c']
```
