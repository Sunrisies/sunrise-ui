---
title: "xorEncrypt"
pageClass: "api-page function-page"
---


# xorEncrypt

<Badge type="tip" text="Function" color="purple" />

## 概述

xorEncrypt function

## 签名

```typescript
const xorEncrypt = (data: string, key: string): string
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| data | `string` | 待加密的数据 |
| key | `string` | 加密密钥 |

## 返回值

**Type**: `string`

> 加密后的数据（Base64编码）

## 案例1

```typescript
const encrypted = xorEncrypt('Secret message', 'myKey');
const decrypted = xorDecrypt(encrypted, 'myKey'); // 'Secret message'
```
