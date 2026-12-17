---
title: "clamp"
description: "数值范围限制"
module: "common/number"
pageClass: "api-page function-page"
---


# clamp

**模块**: `common/number`

<Badge type="tip" text="Function" color="purple" />

## 概述

将数值限制在指定范围内

## 签名

```typescript
const clamp = (value: number, min: number, max: number): number
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| value | `number` | 原始数值 |
| min | `number` | 最小值 |
| max | `number` | 最大值 |

## 返回值

**Type**: `number`

> 限制后的数值

## 案例1

```typescript
clamp(15, 0, 10); // 10
clamp(-5, 0, 10); // 0
```
