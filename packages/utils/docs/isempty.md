---
title: "isEmpty"
pageClass: "api-page function-page"
---


# isEmpty

<Badge type="tip" text="Function" color="purple" />

## 概述

检查字符串是否为空或仅包含空白字符

## 签名

```typescript
const isEmpty = (str: string | null | undefined): boolean
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| str | `string \| null \| undefined` | 待检查的字符串 |

## 返回值

**Type**: `boolean`

> 是否为空字符串

## 案例1

```typescript
isEmpty(''); // true
isEmpty('   '); // true
isEmpty('hello'); // false
```
