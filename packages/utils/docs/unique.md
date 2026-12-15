---
title: "unique"
pageClass: "api-page function-page"
---


# unique

<Badge type="tip" text="Function" color="purple" />

## 概述

unique function

## 签名

```typescript
const unique = (array: T[]): T[]
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| array | `T[]` | 待去重的数组 |

## 返回值

**Type**: `T[]`

> 移除数组中的重复元素，支持基本类型和对象引用

## 案例1

```typescript
unique([1, 2, 2, 3, 1]) // [1, 2, 3]
unique(['a', 'b', 'a']) // ['a', 'b']
```
