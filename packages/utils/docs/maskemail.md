---
title: "maskEmail"
description: "邮箱脱敏"
module: "common/string"
pageClass: "api-page function-page"
---


# maskEmail

**模块**: `common/string`

<Badge type="tip" text="Function" color="purple" />

## 概述

邮箱脱敏

## 签名

```typescript
const maskEmail = (email: string): string
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| email | `string` | 邮箱字符串 |

## 返回值

**Type**: `string`

> 脱敏后的邮箱字符串

## 案例1

```typescript
maskEmail("test@example.com"); // "t**t@example.com"
```
