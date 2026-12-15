---
title: "deepEqual"
description: "深度比较对象"
module: "common/object"
pageClass: "api-page function-page"
---


# deepEqual

**模块**: `common/object`

<Badge type="tip" text="Function" color="purple" />

## 概述

deepEqual function

## 签名

```typescript
const deepEqual = (obj1: any, obj2: any): boolean
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| obj1 | `any` | 第一个要比较的对象 |
| obj2 | `any` | 第二个要比较的对象 |

## 返回值

**Type**: `boolean`

> 递归比较两个对象的所有属性和嵌套对象，判断它们是否完全相等

## 案例1

```typescript
// 简单对象比较
deepEqual({ a: 1, b: 2 }, { a: 1, b: 2 }); // true
deepEqual({ a: 1, b: 2 }, { a: 1, b: 3 }); // false

// 嵌套对象比较
const obj1 = { a: 1, b: { c: 2, d: [3, 4] } };
const obj2 = { a: 1, b: { c: 2, d: [3, 4] } };
deepEqual(obj1, obj2); // true

// 数组比较
deepEqual([1, 2, 3], [1, 2, 3]); // true
deepEqual([1, 2, 3], [1, 2, 4]); // false

// 处理null和undefined
deepEqual(null, null); // true
deepEqual(undefined, undefined); // true
deepEqual(null, undefined); // false
```
