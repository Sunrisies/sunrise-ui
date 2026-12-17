---
title: "formatNumber"
description: "格式化数字"
module: "common/number"
pageClass: "api-page function-page"
---


# formatNumber

**模块**: `common/number`

<Badge type="tip" text="Function" color="purple" />

## 概述

格式化数字

## 签名

```typescript
const formatNumber = (value: number, options: FormatNumberOptions): string
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| value | `number` | 要格式化的数字 |
| options | `FormatNumberOptions` | 格式化配置 |

## 返回值

**Type**: `string`

> 格式化后的字符串

## 案例1

```typescript
formatNumber(1234567); // "1,234,567"
formatNumber(0.12345, { digits: 2, percent: true }); // "12.35%"
```
