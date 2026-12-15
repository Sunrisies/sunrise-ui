---
title: "base64Encode"
pageClass: "api-page function-page"
---


# base64Encode

<Badge type="tip" text="Function" color="purple" />

## 概述

base64Encode function

## 签名

```typescript
const base64Encode = (str: string): string
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| str | `string` | 待编码的字符串 |

## 返回值

**Type**: `string`

> Base64 编码后的字符串

## 案例1

```typescript
const encoded = base64Encode('Hello, world!'); // 'SGVsbG8sIHdvcmxkIQ=='
```
