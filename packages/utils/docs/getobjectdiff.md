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

getObjectDiff function

## 签名

```typescript
const getObjectDiff = (obj1: any, obj2: any): { added: string[]; changed: string[]; removed: string[]; unchanged: string[] }
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| obj1 | `any` | 源对象 |
| obj2 | `any` | 目标对象 |

## 返回值

**Type**: `{ added: string[]; changed: string[]; removed: string[]; unchanged: string[] }`

> 比较两个对象，返回它们之间的差异信息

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
