---
title: "capitalize"
description: "首字母大写"
module: "common/string"
pageClass: "api-page function-page"
---


# capitalize

**模块**: `common/string`

<Badge type="tip" text="Function" color="purple" />

## 概述

首字母大写

## 签名

```typescript
const capitalize = (str: string): string
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| str | `string` | 原始字符串 |

## 返回值

**Type**: `string`

> 首字母大写后的字符串

## 案例1

```typescript
capitalize("hello world"); // "Hello world"
capitalize(""); // ""
```
