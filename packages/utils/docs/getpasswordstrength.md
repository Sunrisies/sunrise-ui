---
title: "getPasswordStrength"
pageClass: "api-page function-page"
---


# getPasswordStrength

<Badge type="tip" text="Function" color="purple" />

## 概述

getPasswordStrength function

## 签名

```typescript
const getPasswordStrength = (password: string): number
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| password | `string` | 待验证的密码 |

## 返回值

**Type**: `number`

> 密码强度等级（0-4，0为最弱，4为最强）

## 案例1

```typescript
getPasswordStrength('123'); // 0
getPasswordStrength('Password123!'); // 4
```
