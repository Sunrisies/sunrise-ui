---
title: "generateRandomString"
pageClass: "api-page function-page"
---


# generateRandomString

<Badge type="tip" text="Function" color="purple" />

## 概述

generateRandomString function

## 签名

```typescript
const generateRandomString = (length: number, charset: string): string
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| length | `number` | 字符串长度，默认为8 |
| charset | `string` | 字符集，默认为字母数字 |

## 返回值

**Type**: `string`

> 随机字符串

## 案例1

```typescript
const randomStr = generateRandomString(12); // 'aB3fG7hJ9kL2'
const secureStr = generateRandomString(16, 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*');
```
