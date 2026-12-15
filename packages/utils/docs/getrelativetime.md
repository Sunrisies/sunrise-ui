---
title: "getRelativeTime"
description: "相对时间描述工具"
module: "common/date"
pageClass: "api-page function-page"
---


# getRelativeTime

**模块**: `common/date`

<Badge type="tip" text="Function" color="purple" />

## 概述

相对时间描述工具

智能格式化相对时间，支持以下特性：
- 支持多种时间单位（秒、分、时、天、周、月、年）
- 支持中英文国际化显示
- 支持未来时间和过去时间
- 支持自定义文案

## 签名

```typescript
const getRelativeTime = (date: string | number | Date, options?: RelativeTimeOptions): string
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| date | `string \| number \| Date` | 目标日期或时间戳 |
| options | `RelativeTimeOptions` | 格式化配置选项对象 |

## 返回值

**Type**: `string`

> 格式化后的相对时间描述字符串

## 案例1

```typescript
// 基本用法（中文）
getRelativeTime(new Date("2024-01-01")); // "x天前"

// 英文显示
getRelativeTime(date, { locale: "en-US" }); // "x days ago"

// 自定义文案（会覆盖默认语言设置）
getRelativeTime(date, {
  messages: {
    minutes: "{count} mins",
    past: "{time} before"
  }
});
```
