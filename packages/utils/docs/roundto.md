---
title: "roundTo"
description: "数值精度处理"
module: "common/number"
pageClass: "api-page function-page"
---


# roundTo

**模块**: `common/number`

<Badge type="tip" text="Function" color="purple" />

## 概述

按指定小数位四舍五入

## 签名

```typescript
const roundTo = (value: number, digits: number): number
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| value | `number` | 原始数值 |
| digits | `number` | 保留小数位，默认为 2 |

## 返回值

**Type**: `number`

> 处理后的数值

## 案例1

```typescript
roundTo(1.2345); // 1.23
roundTo(1.2345, 3); // 1.235
```
