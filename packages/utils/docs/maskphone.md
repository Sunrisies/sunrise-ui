---
title: "maskPhone"
description: "手机号脱敏"
module: "common/string"
pageClass: "api-page function-page"
---


# maskPhone

**模块**: `common/string`

<Badge type="tip" text="Function" color="purple" />

## 概述

手机号脱敏

## 签名

```typescript
const maskPhone = (phone: string, start: number, end: number): string
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| phone | `string` | 手机号字符串 |
| start | `number` | 保留开头位数，默认为 3 |
| end | `number` | 保留结尾位数，默认为 4 |

## 返回值

**Type**: `string`

> 脱敏后的字符串

## 案例1

```typescript
maskPhone("13812345678"); // "138****5678"
```
