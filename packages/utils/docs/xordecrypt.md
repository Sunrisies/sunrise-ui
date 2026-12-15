---
title: "xorDecrypt"
pageClass: "api-page function-page"
---


# xorDecrypt

<Badge type="tip" text="Function" color="purple" />

## 概述

xorDecrypt function

## 签名

```typescript
const xorDecrypt = (encryptedData: string, key: string): string
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| encryptedData | `string` | 加密的数据（Base64编码） |
| key | `string` | 解密密钥 |

## 返回值

**Type**: `string`

> 解密后的原始数据
