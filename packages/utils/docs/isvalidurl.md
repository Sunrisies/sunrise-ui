---
title: "isValidUrl"
pageClass: "api-page function-page"
---


# isValidUrl

<Badge type="tip" text="Function" color="purple" />

## 概述

isValidUrl function

## 签名

```typescript
const isValidUrl = (url: string): boolean
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| url | `string` | 待验证的URL |

## 返回值

**Type**: `boolean`

> 是否为有效的URL

## 案例1

```typescript
isValidUrl('https://www.example.com'); // true
isValidUrl('not-a-url'); // false
```
