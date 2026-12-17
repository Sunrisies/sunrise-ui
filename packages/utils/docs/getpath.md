---
title: "getPath"
description: "路径读取"
module: "common/object"
pageClass: "api-page function-page"
---


# getPath

**模块**: `common/object`

<Badge type="tip" text="Function" color="purple" />

## 概述

按路径读取对象值

## 签名

```typescript
const getPath = (object: unknown, path: string | readonly string | number[], defaultValue?: T): T
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| object | `unknown` | 目标对象 |
| path | `string \| readonly string \| number[]` | 读取路径，支持点号、方括号数组下标或路径数组 |
| defaultValue | `T` | 读取失败时的默认值 |

## 返回值

**Type**: `T`

> 读取到的值或默认值

## 案例1

```typescript
getPath({ a: { b: [1, 2] } }, "a.b[1]"); // 2
getPath({}, "a.b", "default"); // "default"
```
