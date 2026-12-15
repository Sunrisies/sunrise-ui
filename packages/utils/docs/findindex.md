---
title: "findIndex"
pageClass: "api-page function-page"
---


# findIndex

<Badge type="tip" text="Function" color="purple" />

## 概述

查找元素索引增强

在数组中查找元素的索引，支持条件查询

## 签名

```typescript
const findIndex = (array: T[], condition: T | Partial<T> | (item: T) => boolean): number
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| array | `T[]` | 待查找的数组 |
| condition | `T \| Partial<T> \| (item: T) => boolean` | 查找条件（值、谓词函数或对象条件） |

## 返回值

**Type**: `number`

> 找到的索引，未找到返回 -1

## 案例1

```typescript
findIndex([1, 2, 3], 2) // 1
findIndex([{id: 1}, {id: 2}], {id: 2}) // 1
findIndex([1, 2, 3], n => n > 1) // 1
```
