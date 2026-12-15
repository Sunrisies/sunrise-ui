---
title: "truncateDate"
pageClass: "api-page function-page"
---


# truncateDate

<Badge type="tip" text="Function" color="purple" />

## 概述

truncateDate function

## 签名

```typescript
const truncateDate = (date: string | number | Date, precision: "year" | "month" | "day" | "hour" | "minute" | "second"): Date
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| date | `string \| number \| Date` | 日期 |
| precision | `"year" \| "month" \| "day" \| "hour" \| "minute" \| "second"` | 精度 |

## 返回值

**Type**: `Date`

> 将日期截断到指定精度

## 案例1

```typescript
truncateDate(new Date('2024-01-15 14:30:25.123'), 'day') // 2024-01-15 00:00:00
truncateDate(new Date('2024-01-15 14:30:25.123'), 'hour') // 2024-01-15 14:00:00
```
