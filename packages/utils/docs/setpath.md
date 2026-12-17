---
title: "setPath"
description: "路径写入"
module: "common/object"
pageClass: "api-page function-page"
---


# setPath

**模块**: `common/object`

<Badge type="tip" text="Function" color="purple" />

## 概述

按路径写入对象值

路径中的中间节点不存在时会自动创建对象或数组

## 签名

```typescript
const setPath = (object: T, path: string | readonly string | number[], value: unknown): T
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| object | `T` | 目标对象 |
| path | `string \| readonly string \| number[]` | 写入路径，支持点号、方括号数组下标或路径数组 |
| value | `unknown` | 要写入的值 |

## 返回值

**Type**: `T`

> 原始目标对象

## 案例1

```typescript
setPath({}, "a.b[0].c", 1); // { a: { b: [{ c: 1 }] } }
```
