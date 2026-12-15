---
title: "isNil"
pageClass: "api-page function-page"
---


# isNil

<Badge type="tip" text="Function" color="purple" />

## 概述

检查值是否为空值（null、undefined、空字符串、空数组、空对象）

## 签名

```typescript
const isNil = (value: unknown): boolean
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| value | `unknown` | 待检查的值 |

## 返回值

**Type**: `boolean`

> 是否为空值

## 案例1

```typescript
isNil(null); // true
isNil(undefined); // true
isNil(''); // true
isNil([]); // true
isNil({}); // true
isNil(0); // false
isNil(false); // false
```
