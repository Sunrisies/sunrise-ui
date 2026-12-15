---
title: "formatDate"
pageClass: "api-page function-page"
---


# formatDate

<Badge type="tip" text="Function" color="purple" />

## 概述

formatDate function

## 签名

```typescript
const formatDate = (date: string | number | Date, options: DateFormatOptions): string
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| date | `string \| number \| Date` | 日期 |
| options | `DateFormatOptions` | 格式化选项 |

## 返回值

**Type**: `string`

> 支持更多格式的日期格式化

## 案例1

```typescript
// 标准格式
formatDate(new Date(), { template: 'YYYY-MM-DD HH:mm:ss' })

// 中文格式
formatDate(new Date(), {
  template: 'YYYY年MM月DD日 HH时mm分ss秒',
  locale: 'zh-CN'
})

// 12小时制
formatDate(new Date(), {
  template: 'YYYY-MM-DD hh:mm:ss a',
  use24Hour: false
})

// 包含毫秒
formatDate(new Date(), {
  template: 'YYYY-MM-DD HH:mm:ss.SSS',
  showMilliseconds: true
})
```
