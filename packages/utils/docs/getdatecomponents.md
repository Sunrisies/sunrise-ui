---
title: "getDateComponents"
pageClass: "api-page function-page"
---


# getDateComponents

<Badge type="tip" text="Function" color="purple" />

## 概述

getDateComponents function

## 签名

```typescript
const getDateComponents = (date: string | number | Date): DateComponents
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| date | `string \| number \| Date` | 日期 |

## 返回值

**Type**: `DateComponents`

> 获取日期的各个组成部分

## 案例1

```typescript
const components = getDateComponents(new Date('2024-01-15 14:30:25.123'));
// {
//   year: 2024,
//   month: 1,
//   day: 15,
//   hour: 14,
//   minute: 30,
//   second: 25,
//   millisecond: 123,
//   dayOfWeek: 1 (周一)
// }
```
