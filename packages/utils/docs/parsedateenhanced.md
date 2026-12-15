---
title: "parseDateEnhanced"
pageClass: "api-page function-page"
---


# parseDateEnhanced

<Badge type="tip" text="Function" color="purple" />

## 概述

parseDateEnhanced function

## 签名

```typescript
const parseDateEnhanced = (dateStr: string | number | Date, options: ParseOptions): Date
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| dateStr | `string \| number \| Date` | 日期字符串 |
| options | `ParseOptions` | 解析选项 |

## 返回值

**Type**: `Date`

> 支持多种格式的日期解析

## 案例1

```typescript
// 多种格式支持
parseDateEnhanced('2024-01-01')
parseDateEnhanced('2024/01/01')
parseDateEnhanced('01-01-2024')
parseDateEnhanced('2024年01月01日')
parseDateEnhanced('January 1, 2024')

// 严格模式
parseDateEnhanced('invalid', { strict: true }) // 抛出错误

// 指定时区
parseDateEnhanced('2024-01-01 12:00:00', { timezone: 'Asia/Shanghai' })
```
