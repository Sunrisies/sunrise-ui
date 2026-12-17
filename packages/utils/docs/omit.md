---
title: "omit"
description: "排除对象属性"
module: "common/object"
pageClass: "api-page function-page"
---


# omit

**模块**: `common/object`

<Badge type="tip" text="Function" color="purple" />

## 概述

排除对象中的指定属性

## 签名

```typescript
const omit = (obj: T, keys: readonly K[]): Omit<T, K>
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| obj | `T` | 源对象 |
| keys | `readonly K[]` | 要排除的属性列表 |

## 返回值

**Type**: `Omit<T, K>`

> 不包含排除属性的新对象

## 案例1

```typescript
omit({ a: 1, b: 2, c: 3 }, ["b"]); // { a: 1, c: 3 }
```
