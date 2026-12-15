---
title: "deepClone"
description: "深度克隆对象"
module: "common/object"
pageClass: "api-page function-page"
---


# deepClone

**模块**: `common/object`

<Badge type="tip" text="Function" color="purple" />

## 概述

deepClone function

## 签名

```typescript
const deepClone = (obj: T): T
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| obj | `T` | 要克隆的对象 |

## 返回值

**Type**: `T`

> 创建一个对象的深拷贝，包括所有嵌套对象和数组

## 案例1

```typescript
const original = { a: 1, b: { c: 2 } };
const cloned = deepClone(original);

// 修改克隆对象不会影响原对象
cloned.b.c = 3;
console.log(original.b.c); // 2
console.log(cloned.b.c); // 3
```
