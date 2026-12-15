---
title: "compareDates"
pageClass: "api-page function-page"
---


# compareDates

<Badge type="tip" text="Function" color="purple" />

## 概述

compareDates function

## 签名

```typescript
const compareDates = (date1: string | number | Date, date2: string | number | Date): DateComparison
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| date1 | `string \| number \| Date` | 第一个日期 |
| date2 | `string \| number \| Date` | 第二个日期（默认为当前时间） |

## 返回值

**Type**: `DateComparison`

> 比较两个日期的相对关系

## 案例1

```typescript
const result = compareDates('2024-01-01', '2024-01-02');
console.log(result.isBefore); // true
console.log(result.diff); // -86400000 (毫秒)
console.log(result.relative); // "1天前"
```
