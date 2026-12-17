---
title: "mergeDeep"
description: "深度合并对象"
module: "common/object"
pageClass: "api-page function-page"
---


# mergeDeep

**模块**: `common/object`

<Badge type="tip" text="Function" color="purple" />

## 概述

深度合并对象

递归合并普通对象，不修改原对象；数组和基础类型会被克隆后覆盖

## 签名

```typescript
const mergeDeep = (target: T, sources: Record<string, any> | Partial<T>[]): T
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| target | `T` | 目标对象 |
| sources | `Record<string, any> \| Partial<T>[]` | 要合并的源对象 |

## 返回值

**Type**: `T`

> 合并后的新对象

## 案例1

```typescript
mergeDeep({ a: 1, b: { c: 2 } }, { b: { d: 3 } });
// { a: 1, b: { c: 2, d: 3 } }
```
