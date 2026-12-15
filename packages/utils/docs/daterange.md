---
title: "dateRange"
pageClass: "api-page function-page"
---


# dateRange

<Badge type="tip" text="Function" color="purple" />

## 概述

dateRange function

## 签名

```typescript
const dateRange = (start: string | number | Date, end: string | number | Date, options: DateRangeOptions): Date[]
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| start | `string \| number \| Date` | 开始日期 |
| end | `string \| number \| Date` | 结束日期 |
| options | `DateRangeOptions` | 配置选项 |

## 返回值

**Type**: `Date[]`

> 生成两个日期之间的日期数组

## 案例1

```typescript
// 生成一周的日期
dateRange('2024-01-01', '2024-01-07');

// 按周生成
dateRange('2024-01-01', '2024-01-31', { unit: 'week', step: 1 });

// 不包含结束日期
dateRange('2024-01-01', '2024-01-05', { includeEnd: false });
```
