---
title: "isValidEmail"
pageClass: "api-page function-page"
---


# isValidEmail

<Badge type="tip" text="Function" color="purple" />

## 概述

isValidEmail function

## 签名

```typescript
const isValidEmail = (email: string): boolean
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| email | `string` | 待验证的电子邮件地址 |

## 返回值

**Type**: `boolean`

> 是否为有效的电子邮件地址

## 案例1

```typescript
isValidEmail('user@example.com'); // true
isValidEmail('invalid-email'); // false
```
