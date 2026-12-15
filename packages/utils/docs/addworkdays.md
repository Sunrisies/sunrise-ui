---
title: "addWorkdays"
pageClass: "api-page function-page"
---


# addWorkdays

<Badge type="tip" text="Function" color="purple" />

## 概述

addWorkdays function

## 签名

```typescript
const addWorkdays = (startDate: string | number | Date, workdays: number, options: WorkdayOptions): Date
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| startDate | `string \| number \| Date` | 开始日期 |
| workdays | `number` | 工作日数量 |
| options | `WorkdayOptions` | 配置选项 |

## 返回值

**Type**: `Date`

> 计算从指定日期开始的N个工作日后的日期

## 案例1

```typescript
// 计算5个工作日后
addWorkdays(new Date('2024-01-01'), 5)

// 自定义工作日（周一到周五）
addWorkdays(new Date('2024-01-01'), 5, {
  workdays: [1, 2, 3, 4, 5],
  holidays: ['2024-01-01', '2024-12-25']
})
```
