---
title: "sortBy"
pageClass: "api-page function-page"
---


# sortBy

<Badge type="tip" text="Function" color="purple" />

## 概述

数组排序增强

对数组进行排序，支持自定义比较器和多字段排序

## 签名

```typescript
const sortBy = (array: T[], comparator?: keyof T | { field: keyof T; order?: "asc" | "desc" }[] | (a: T, b: T) => number): T[]
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| array | `T[]` | 待排序的数组 |
| comparator | `keyof T \| { field: keyof T; order?: "asc" \| "desc" }[] \| (a: T, b: T) => number` | 比较器函数或字段配置 |

## 返回值

**Type**: `T[]`

> 排序后的新数组

## 案例1

```typescript
// 基本排序
sortBy([3, 1, 2]) // [1, 2, 3]

// 对象数组按字段排序
sortBy([{age: 25}, {age: 18}], 'age') // [{age: 18}, {age: 25}]

// 自定义比较器
sortBy(['apple', 'banana', 'cherry'], (a, b) => b.localeCompare(a))

// 多字段排序
sortBy(
  [{name: 'John', age: 30}, {name: 'Jane', age: 25}],
  [{field: 'age', order: 'asc'}, {field: 'name', order: 'desc'}]
)
```
