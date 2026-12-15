---
title: "isValidPhone"
pageClass: "api-page function-page"
---


# isValidPhone

<Badge type="tip" text="Function" color="purple" />

## 概述

isValidPhone function

## 签名

```typescript
const isValidPhone = (phone: string): boolean
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| phone | `string` | 待验证的手机号码 |

## 返回值

**Type**: `boolean`

> 是否为有效的手机号码

## 案例1

```typescript
isValidPhone('13812345678'); // true
isValidPhone('123456'); // false
```
