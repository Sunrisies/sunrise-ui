---
title: "base64Decode"
pageClass: "api-page function-page"
---


# base64Decode

<Badge type="tip" text="Function" color="purple" />

## 概述

base64Decode function

## 签名

```typescript
const base64Decode = (str: string): string
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| str | `string` | Base64 编码的字符串 |

## 返回值

**Type**: `string`

> 解码后的原始字符串

## 案例1

```typescript
const decoded = base64Decode('SGVsbG8sIHdvcmxkIQ=='); // 'Hello, world!'
```
