---
title: "compact"
pageClass: "api-page function-page"
---


# compact

<Badge type="tip" text="Function" color="purple" />

## 概述

数组去空

移除数组中的空值（null、undefined、空字符串）

## 签名

```typescript
const compact = (array: T | null | undefined[]): T[]
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| array | `T \| null \| undefined[]` | 待处理的数组 |

## 返回值

**Type**: `T[]`

> 去空后的新数组

## 案例1

```typescript
compact([1, null, 2, undefined, 3, '']) // [1, 2, 3]
compact(['a', null, 'b', undefined]) // ['a', 'b']
```
