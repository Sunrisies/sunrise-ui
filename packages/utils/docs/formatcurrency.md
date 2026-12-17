---
title: "formatCurrency"
description: "格式化货币"
module: "common/number"
pageClass: "api-page function-page"
---


# formatCurrency

**模块**: `common/number`

<Badge type="tip" text="Function" color="purple" />

## 概述

格式化货币金额

## 签名

```typescript
const formatCurrency = (value: number, options: FormatCurrencyOptions): string
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| value | `number` | 金额数值 |
| options | `FormatCurrencyOptions` | 格式化配置 |

## 返回值

**Type**: `string`

> 格式化后的货币字符串

## 案例1

```typescript
formatCurrency(1234.5); // "¥1,234.50"
formatCurrency(1234.5, { currency: "USD", locale: "en-US" }); // "$1,234.50"
```
