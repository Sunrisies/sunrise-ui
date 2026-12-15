---
title: "toTimezone"
pageClass: "api-page function-page"
---


# toTimezone

<Badge type="tip" text="Function" color="purple" />

## 概述

toTimezone function

## 签名

```typescript
const toTimezone = (date: string | number | Date, options: TimezoneOptions): string | Date
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| date | `string \| number \| Date` | 日期 |
| options | `TimezoneOptions` | 时区配置 |

## 返回值

**Type**: `string | Date`

> 将日期转换到指定时区

## 案例1

```typescript
// 转换到纽约时区
toTimezone(new Date(), { timezone: 'America/New_York' })

// 转换为指定时区的字符串
toTimezone('2024-01-01T12:00:00Z', {
  timezone: 'Asia/Shanghai',
  keepLocalTime: false
})
```
