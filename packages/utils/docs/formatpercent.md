---
title: "formatPercent"
description: "格式化百分比"
module: "common/number"
pageClass: "api-page function-page"
---


# formatPercent

**模块**: `common/number`

<Badge type="tip" text="Function" color="purple" />

## 概述

格式化百分比数值

## 签名

```typescript
const formatPercent = (value: number, options: FormatPercentOptions): string
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| value | `number` | 小数形式的比例值 |
| options | `FormatPercentOptions` | 格式化配置 |

## 返回值

**Type**: `string`

> 格式化后的百分比字符串

## 案例1

```typescript
formatPercent(0.1234, { digits: 2 }); // "12.34%"
```
