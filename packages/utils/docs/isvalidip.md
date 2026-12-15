---
title: "isValidIp"
pageClass: "api-page function-page"
---


# isValidIp

<Badge type="tip" text="Function" color="purple" />

## 概述

isValidIp function

## 签名

```typescript
const isValidIp = (ip: string): boolean
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| ip | `string` | 待验证的IP地址 |

## 返回值

**Type**: `boolean`

> 是否为有效的IP地址

## 案例1

```typescript
isValidIp('192.168.1.1'); // true
isValidIp('256.256.256.256'); // false
```
