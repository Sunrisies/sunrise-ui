---
title: "isValidDate"
pageClass: "api-page function-page"
---


# isValidDate

<Badge type="tip" text="Function" color="purple" />

## 概述

isValidDate function

## 签名

```typescript
const isValidDate = (date: unknown): boolean
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| date | `unknown` | 日期 |

## 返回值

**Type**: `boolean`

> 检查日期是否有效

## 案例1

```typescript
isValidDate(new Date()) // true
isValidDate('invalid') // false
isValidDate(new Date('Invalid')) // false
```
