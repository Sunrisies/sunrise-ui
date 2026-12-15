---
title: "isValidIdCard"
pageClass: "api-page function-page"
---


# isValidIdCard

<Badge type="tip" text="Function" color="purple" />

## 概述

isValidIdCard function

## 签名

```typescript
const isValidIdCard = (idCard: string): boolean
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| idCard | `string` | 待验证的身份证号码 |

## 返回值

**Type**: `boolean`

> 是否为有效的身份证号码

## 案例1

```typescript
isValidIdCard('11010519491231002X'); // true
isValidIdCard('123456789012345678'); // false
```
