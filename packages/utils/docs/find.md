---
title: "find"
pageClass: "api-page function-page"
---


# find

<Badge type="tip" text="Function" color="purple" />

## 概述

数组查找增强

在数组中查找元素，支持条件查询和返回索引

## 签名

```typescript
const find = (array: T[], condition: T | Partial<T> | (item: T) => boolean): T | null
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| array | `T[]` | 待查找的数组 |
| condition | `T \| Partial<T> \| (item: T) => boolean` | 查找条件（值、谓词函数或对象条件） |

## 返回值

**Type**: `T | null`

> 找到的元素或索引，未找到返回 null 或 -1

## 案例1

```typescript
// 查找元素
find([1, 2, 3], 2) // 2
find([{id: 1}, {id: 2}], {id: 2}) // {id: 2}
find([1, 2, 3], n => n > 1) // 2

// 查找索引
findIndex([1, 2, 3], 2) // 1
findIndex([{id: 1}, {id: 2}], {id: 2}) // 1
```
