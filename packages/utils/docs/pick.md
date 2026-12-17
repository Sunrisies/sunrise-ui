---
title: "pick"
description: "选取对象属性"
module: "common/object"
pageClass: "api-page function-page"
---


# pick

**模块**: `common/object`

<Badge type="tip" text="Function" color="purple" />

## 概述

选取对象中的指定属性

## 签名

```typescript
const pick = (obj: T, keys: readonly K[]): Pick<T, K>
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| obj | `T` | 源对象 |
| keys | `readonly K[]` | 要选取的属性列表 |

## 返回值

**Type**: `Pick<T, K>`

> 包含所选属性的新对象

## 案例1

```typescript
pick({ a: 1, b: 2, c: 3 }, ["a", "c"]); // { a: 1, c: 3 }
```
