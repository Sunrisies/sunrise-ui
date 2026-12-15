---
title: "addDays"
pageClass: "api-page function-page"
---


# addDays

<Badge type="tip" text="Function" color="purple" />

## 概述

日期计算 - 加减日期

对日期进行加减运算，支持年、月、周、天、小时、分钟、秒

## 签名

```typescript
const addDays = (date: string | number | Date, options: DateCalculationOptions): Date
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| date | `string \| number \| Date` | 原始日期 |
| options | `DateCalculationOptions` | 计算配置 |

## 返回值

**Type**: `Date`

> 计算后的新日期

## 案例1

```typescript
// 基本用法
addDays(new Date('2024-01-01'), { days: 5 }) // 2024-01-06

// 复杂计算
addDays(new Date('2024-01-01'), {
  months: 1,
  days: 2,
  hours: 3
})

// 负数表示减法
addDays(new Date('2024-01-01'), { days: -1 }) // 2023-12-31
```
