---
title: "getObjectDiff"
description: "对象差异比较"
module: "common/object"
pageClass: "api-page function-page"
---


# getObjectDiff

**模块**: `common/object`

<Badge type="tip" text="Function" color="purple" />

## 概述

比较两个对象并返回差异

比较两个对象，返回它们之间的差异信息

## 签名

```typescript
const getObjectDiff = (obj1: unknown, obj2: unknown): { added: string[]; changed: string[]; removed: string[]; unchanged: string[] }
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| obj1 | `unknown` | 源对象 |
| obj2 | `unknown` | 目标对象 |

## 返回值

**Type**: `{ added: string[]; changed: string[]; removed: string[]; unchanged: string[] }`

> 包含差异信息的对象

## 案例1

```typescript
const obj1 = { a: 1, b: 2, c: 3 };
const obj2 = { a: 1, b: 4, d: 5 };

const diff = getObjectDiff(obj1, obj2);
console.log(diff);
// {
//   added: ['d'],
//   removed: ['c'],
//   changed: ['b'],
//   unchanged: ['a']
// }
```
